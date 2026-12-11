import React, { useState, useEffect, useRef, useMemo } from 'react';
import { View, Text, Pressable, TextInput, ScrollView, StyleSheet, Animated } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const START_LANG = 'ja';
const LANG_KEY = 'commonroot-lang';

const I18N = {
  ja: {
    tagline: '根っこは、きっと同じ',
    langA11y: '言語を切り替える（日本語 / 英語）',
    tabRoot: '共通点',
    tabToge: 'トゲ度',
    tabWords: '一言',
    breatheTitle: '🌿 ちょっと深呼吸',
    breatheSub: '息を吸って…吐いて。投稿する前に、相手との「根っこ」を探してみよう。',
    opinionLabel: 'あなたがモヤッとした意見',
    opinionPh: '例：制服なんていらない',
    samplesLabel: 'よくある例',
    s1: '制服なんていらない',
    s2: '子どもにスマホはまだ早い',
    s3: 'リモートワークなんて甘えだ',
    guessNote: '例を選ぶと、相手が大事にしていそうなものを予想して選んでおくよ',
    meLabel: 'あなたが大事にしたいもの',
    themLabel: '相手が大事にしていそうなもの',
    you: 'あなた',
    them: '相手',
    vennEmpty: '両方のカードを選ぶと、重なりに共通点が浮かぶよ',
    rootFound: '🤝 根っこは同じ',
    noRoot: 'まだ重なりがないみたい。相手の大事なものを、あなたも大事にしていないかな？',
    hintQ: '💡 あなたも「{v}」は大事だと思いますか？',
    hintYes: 'うん、大事',
    toWords: 'この共通点から一言をつくる',
    resetCards: '選び直す',
    sep: '・',
    togeTitle: '🌵 トゲ度チェック',
    togeSub: '投稿したい文を書くと、トゲまるが反応するよ',
    draftLabel: '投稿したい文',
    draftPh: 'ここに書いてみて…',
    togeScore: 'トゲ度',
    previewLabel: 'トゲのある言葉',
    noHits: '強い言葉は見つからなかったよ',
    clear: '消す',
    trySample: 'トゲトゲ例',
    sampleToge: 'そんな考え絶対ありえない。頭おかしいでしょ！！',
    findWords: '共通点から言い換える',
    drop: 'トゲが減った！',
    togeName: 'トゲまる',
    b0: '投稿したい文を書いてみてね',
    b1: 'トゲトゲだよ…ひと呼吸しよう',
    b2: 'ちょっとチクチクするかも',
    b3: 'いい感じ、あと少し！',
    b4: 'ふぅ…トゲが減って花が咲いたよ',
    wordsTitle: '💬 こう言ってみない？',
    wordsSub: '共通点から話しはじめると伝わりやすい',
    pickRoot: '共通点',
    noRootNote: 'まだ共通点がないので、ここから大事な価値を1つ選んでね',
    goRoot: '共通点を探す',
    ngLabel: 'こう言いたくなったけど…',
    ngSample: 'そんな考え、ありえない！',
    okLabel: '共通点から始める一言',
    copy: 'コピー',
    measure: 'トゲ度を測る',
    copied: '📋 コピーしました',
    copyFail: '文字を長押しして選ぶとコピーできるよ',
    p1: '{v}を大事にしたい気持ちは、きっと同じですよね。',
    p2: '守りたいもの（{v}）は同じなので、やり方を一緒に考えたいです。',
    p3: '私も{v}は大切だと思っています。そのうえで、少し違う見方を話してもいいですか？',
    p4: '{v}のためには、どんな方法がいいと思いますか？',
    v_safety: '安全',
    v_freedom: '自由',
    v_fairness: '公平',
    v_individuality: '個性',
    v_kids: '子どもの幸せ',
    v_tradition: '伝統',
    v_family: '家族',
    v_health: '健康',
    v_kindness: '思いやり',
    v_honesty: '正直さ',
    v_growth: '成長',
    v_peace: '安心',
  },
  en: {
    tagline: 'Deep down, we share the same root',
    langA11y: 'Switch language (Japanese / English)',
    tabRoot: 'Common',
    tabToge: 'Spikes',
    tabWords: 'Words',
    breatheTitle: '🌿 Take a breath',
    breatheSub: 'Breathe in… breathe out. Before you post, look for the root you share.',
    opinionLabel: 'The opinion that upset you',
    opinionPh: 'e.g. School uniforms are pointless',
    samplesLabel: 'Common examples',
    s1: 'School uniforms are pointless',
    s2: 'Kids are too young for smartphones',
    s3: 'Working from home is just lazy',
    guessNote: 'Pick an example and we will guess what they care about',
    meLabel: 'What you care about',
    themLabel: 'What they might care about',
    you: 'You',
    them: 'Them',
    vennEmpty: 'Pick cards on both sides to see what overlaps',
    rootFound: '🤝 Same root:',
    noRoot: 'No overlap yet. Do you also care about something they value?',
    hintQ: '💡 Do you also think "{v}" matters?',
    hintYes: 'Yes, it matters',
    toWords: 'Write a message from this',
    resetCards: 'Start over',
    sep: ', ',
    togeTitle: '🌵 Spike Check',
    togeSub: 'Write your post and Togemaru will react',
    draftLabel: 'Your post',
    draftPh: 'Type here…',
    togeScore: 'Spikiness',
    previewLabel: 'Spiky words',
    noHits: 'No harsh words found',
    clear: 'Clear',
    trySample: 'Spiky example',
    sampleToge: 'That idea is ridiculous. Are you insane? Shut up!!',
    findWords: 'Rephrase from common ground',
    drop: 'Fewer spikes!',
    togeName: 'Togemaru',
    b0: 'Write the post you want to share',
    b1: 'So spiky… take a breath',
    b2: 'That might sting a little',
    b3: 'Nice, almost there!',
    b4: 'Phew… fewer spikes, and a flower bloomed',
    wordsTitle: '💬 How about saying this?',
    wordsSub: 'Starting from common ground helps people listen',
    pickRoot: 'Common ground',
    noRootNote: 'No common ground yet. Pick one value to start from.',
    goRoot: 'Find common ground',
    ngLabel: 'You wanted to say…',
    ngSample: 'That idea is ridiculous!',
    okLabel: 'Start with what you share',
    copy: 'Copy',
    measure: 'Check spikes',
    copied: '📋 Copied',
    copyFail: 'Long-press the text to select and copy it',
    p1: 'I think we both care about {v}.',
    p2: 'We want to protect the same thing ({v}), so let’s work out the how together.',
    p3: 'I also think {v} matters. Can I share a slightly different view?',
    p4: 'What do you think is the best way to support {v}?',
    v_safety: 'Safety',
    v_freedom: 'Freedom',
    v_fairness: 'Fairness',
    v_individuality: 'Individuality',
    v_kids: "Children's happiness",
    v_tradition: 'Tradition',
    v_family: 'Family',
    v_health: 'Health',
    v_kindness: 'Kindness',
    v_honesty: 'Honesty',
    v_growth: 'Growth',
    v_peace: 'Peace of mind',
  },
};

const C = {
  bg: '#eef6f3',
  card: '#ffffff',
  text: '#24423a',
  sub: '#5f8579',
  primary: '#2e7d66',
  chip: '#d7ebe4',
  me: '#c95d38',
  you: '#3f6fd1',
  pink: '#f2a7b8',
  pot: '#d98b5f',
  danger: '#c24a2f',
};

const VALUES = ['safety', 'freedom', 'fairness', 'individuality', 'kids', 'tradition', 'family', 'health', 'kindness', 'honesty', 'growth', 'peace'];

const SCENARIOS = [
  { key: 's1', them: ['freedom', 'individuality'] },
  { key: 's2', them: ['safety', 'kids', 'health'] },
  { key: 's3', them: ['fairness', 'growth'] },
];

const TOGE_WORDS = [
  ['死ね', 50], ['消えろ', 45], ['頭おかしい', 35], ['バカ', 35], ['馬鹿', 35], ['アホ', 30], ['黙れ', 35],
  ['ゴミ', 35], ['老害', 35], ['クズ', 35], ['無能', 30], ['クソ', 30], ['ありえない', 25], ['あり得ない', 25],
  ['うざい', 25], ['ウザい', 25], ['いい加減にしろ', 25], ['意味不明', 20], ['論外', 20], ['最悪', 15],
  ['恥ずかしい', 15], ['絶対', 10], ['！！', 10], ['!!', 10],
  ['shut up', 35], ['idiot', 35], ['stupid', 35], ['insane', 30], ['trash', 30], ['garbage', 30],
  ['pathetic', 30], ['dumb', 30], ['clown', 25], ['ridiculous', 25], ['nonsense', 20], ['hate', 20],
  ['worst', 15], ['never', 10], ['always', 10],
].sort((a, b) => b[0].length - a[0].length);

const SOFT_WORDS = ['同じ', '思います', '思って', 'かもしれ', '一緒に', 'ありがとう', '気持ち', '大切', '大事', 'same', 'i think', 'maybe', 'together', 'understand', 'thank', 'care about', 'matters'];

function segments(text) {
  const lower = text.toLowerCase();
  const out = [];
  let buf = '';
  let i = 0;
  while (i < text.length) {
    const w = TOGE_WORDS.find(([word]) => lower.startsWith(word, i));
    if (w) {
      if (buf) { out.push({ text: buf }); buf = ''; }
      out.push({ text: text.slice(i, i + w[0].length), hit: true, points: w[1] });
      i += w[0].length;
    } else {
      buf += text[i];
      i += 1;
    }
  }
  if (buf) out.push({ text: buf });
  return out;
}

function analyze(text) {
  if (!text.trim()) return 0;
  const lower = text.toLowerCase();
  let score = 5;
  segments(text).forEach((s) => { if (s.hit) score += s.points; });
  SOFT_WORDS.forEach((w) => { if (lower.includes(w)) score -= 8; });
  return Math.max(0, Math.min(100, score));
}

const SPIKES = [
  { l: 40, b: 120, r: '-25deg' }, { l: 88, b: 112, r: '25deg' },
  { l: 24, b: 92, r: '-25deg' }, { l: 104, b: 100, r: '25deg' },
  { l: 40, b: 90, r: '-15deg' }, { l: 88, b: 84, r: '15deg' },
  { l: 40, b: 58, r: '-20deg' }, { l: 88, b: 56, r: '20deg' },
];

export default function App() {
  return (
    <SafeAreaProvider>
      <Main />
    </SafeAreaProvider>
  );
}

function Chip({ label, selected, color, onPress, testID }) {
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      accessibilityLabel={label}
      style={({ pressed }) => [styles.chip, selected && { backgroundColor: color }, pressed && { opacity: 0.75 }]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextOn]}>{label}</Text>
    </Pressable>
  );
}

function Venn({ meOnly, themOnly, both, t, pulse }) {
  const side = (arr) => (
    <>
      {arr.slice(0, 3).map((v) => (
        <Text key={v} style={styles.vside} numberOfLines={2}>{t('v_' + v)}</Text>
      ))}
      {arr.length > 3 && <Text style={styles.vside}>+{arr.length - 3}</Text>}
    </>
  );
  return (
    <View style={styles.venn} testID="venn-diagram">
      <View style={[styles.circle, { left: 15, backgroundColor: 'rgba(255,159,122,0.55)' }]} />
      <View style={[styles.circle, { left: 115, backgroundColor: 'rgba(91,141,239,0.45)' }]} />
      <View style={[styles.vcol, { left: 20, width: 74 }]}>{side(meOnly)}</View>
      <View style={[styles.vcol, { left: 186, width: 74 }]}>{side(themOnly)}</View>
      <Animated.View style={[styles.vcol, { left: 98, width: 84, transform: [{ scale: pulse }] }]}>
        {both.slice(0, 3).map((v) => (
          <View key={v} style={styles.vboth}>
            <Text style={styles.vbothText} numberOfLines={2}>{t('v_' + v)}</Text>
          </View>
        ))}
      </Animated.View>
    </View>
  );
}

function Togemaru({ score, bloom, anim }) {
  const spikes = Math.min(8, Math.ceil(score / 12.5));
  const bodyColor = score >= 50 ? '#4f9a6e' : '#7cc49a';
  const happy = score < 40;
  return (
    <Animated.View style={[styles.cactus, { transform: [{ scale: anim }] }]} testID="togemaru">
      {SPIKES.slice(0, spikes).map((s, i) => (
        <View key={i} style={[styles.spike, { left: s.l, bottom: s.b, transform: [{ rotate: s.r }] }]} />
      ))}
      <View style={[styles.arm, { left: 34, bottom: 66, height: 36, backgroundColor: bodyColor }]} />
      <View style={[styles.arm, { left: 88, bottom: 78, height: 30, backgroundColor: bodyColor }]} />
      <View style={[styles.body, { backgroundColor: bodyColor }]}>
        <View style={[styles.eye, { left: 10 }]} />
        <View style={[styles.eye, { left: 24 }]} />
        {happy ? <View style={styles.smile} /> : <View style={styles.frown} />}
        {bloom && <View style={[styles.cheek, { left: 3 }]} />}
        {bloom && <View style={[styles.cheek, { left: 31 }]} />}
      </View>
      <View style={styles.pot} />
      <View style={styles.potRim} />
      {bloom && <Text style={styles.flower}>🌸</Text>}
    </Animated.View>
  );
}

function Main() {
  const [lang, setLang] = useState(START_LANG);
  const [tab, setTab] = useState('root');
  const [scenario, setScenario] = useState(null);
  const [customOpinion, setCustomOpinion] = useState('');
  const [me, setMe] = useState([]);
  const [them, setThem] = useState([]);
  const [rootPick, setRootPick] = useState(null);
  const [draft, setDraft] = useState('');
  const [peak, setPeak] = useState(0);
  const [toast, setToast] = useState('');
  const pulse = useRef(new Animated.Value(1)).current;
  const bloomAnim = useRef(new Animated.Value(1)).current;

  const t = (k) => (I18N[lang][k] !== undefined ? I18N[lang][k] : k);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(LANG_KEY);
        if (saved === 'ja' || saved === 'en') setLang(saved);
      } catch (e) {}
    })();
  }, []);

  const switchLang = () => {
    const next = lang === 'ja' ? 'en' : 'ja';
    setLang(next);
    try { AsyncStorage.setItem(LANG_KEY, next).catch(() => {}); } catch (e) {}
  };

  const both = me.filter((v) => them.includes(v));
  const meOnly = me.filter((v) => !them.includes(v));
  const themOnly = them.filter((v) => !me.includes(v));
  const hintValue = themOnly[0];

  useEffect(() => {
    if (both.length > 0) {
      pulse.setValue(1.2);
      Animated.spring(pulse, { toValue: 1, friction: 4, useNativeDriver: true }).start();
    }
  }, [both.length]);

  const score = useMemo(() => analyze(draft), [draft]);
  const segs = useMemo(() => segments(draft), [draft]);
  const hasHits = segs.some((s) => s.hit);
  const bloom = draft.trim().length > 0 && score <= 20;

  useEffect(() => { if (score > peak) setPeak(score); }, [score]);

  useEffect(() => {
    if (bloom) {
      bloomAnim.setValue(0.85);
      Animated.spring(bloomAnim, { toValue: 1, friction: 3, useNativeDriver: true }).start();
    }
  }, [bloom]);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(''), 2400);
    return () => clearTimeout(id);
  }, [toast]);

  const toggle = (list, setList, v) => {
    setList(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  };

  const pickScenario = (s) => {
    setScenario(s.key);
    setThem(s.them);
  };

  const opinionText = scenario ? t(scenario) : customOpinion;

  const candidates = both.length ? both : VALUES;
  const root = rootPick && candidates.includes(rootPick) ? rootPick : candidates[0];
  const rootName = lang === 'en' ? t('v_' + root).toLowerCase() : t('v_' + root);
  const phrases = ['p1', 'p2', 'p3', 'p4'].map((k) => t(k).replace('{v}', rootName));

  const copyText = async (txt) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
        setToast(t('copied'));
      } else {
        setToast(t('copyFail'));
      }
    } catch (e) {
      setToast(t('copyFail'));
    }
  };

  const meterColor = score >= 60 ? C.danger : score > 30 ? '#e0a83e' : '#5fb48f';
  const bubble = !draft.trim() ? t('b0') : score >= 70 ? t('b1') : score >= 40 ? t('b2') : score > 20 ? t('b3') : t('b4');
  const ngText = draft.trim() && score >= 30 ? draft : t('ngSample');

  const renderRoot = () => (
    <>
      <Text style={styles.title}>{t('breatheTitle')}</Text>
      <Text style={styles.sub}>{t('breatheSub')}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>{t('opinionLabel')}</Text>
        <TextInput
          testID="opinion-input"
          value={opinionText}
          onChangeText={(v) => { setScenario(null); setCustomOpinion(v); }}
          placeholder={t('opinionPh')}
          placeholderTextColor="#8aa79e"
          accessibilityLabel={t('opinionLabel')}
          style={styles.input}
        />
        <Text style={[styles.small, { marginTop: 10 }]}>{t('samplesLabel')}</Text>
        <View style={styles.chips}>
          {SCENARIOS.map((s) => (
            <Chip key={s.key} testID={'scenario-' + s.key} label={t(s.key)} selected={scenario === s.key} color={C.primary} onPress={() => pickScenario(s)} />
          ))}
        </View>
        <Text style={styles.small}>{t('guessNote')}</Text>
      </View>

      <Text style={styles.section}>{t('meLabel')}</Text>
      <View style={styles.chips}>
        {VALUES.map((v) => (
          <Chip key={v} testID={'me-' + v} label={t('v_' + v)} selected={me.includes(v)} color={them.includes(v) ? C.primary : C.me} onPress={() => toggle(me, setMe, v)} />
        ))}
      </View>

      <Text style={styles.section}>{t('themLabel')}</Text>
      <View style={styles.chips}>
        {VALUES.map((v) => (
          <Chip key={v} testID={'them-' + v} label={t('v_' + v)} selected={them.includes(v)} color={me.includes(v) ? C.primary : C.you} onPress={() => toggle(them, setThem, v)} />
        ))}
      </View>

      <View style={styles.card}>
        <Venn meOnly={meOnly} themOnly={themOnly} both={both} t={t} pulse={pulse} />
        <View style={styles.legend}>
          <View style={[styles.dot, { backgroundColor: '#ff9f7a' }]} />
          <Text style={styles.legendText}>{t('you')}</Text>
          <View style={[styles.dot, { backgroundColor: '#5b8def', marginLeft: 16 }]} />
          <Text style={styles.legendText}>{t('them')}</Text>
        </View>
        <View style={styles.result} testID="root-result">
          {me.length === 0 || them.length === 0 ? (
            <Text style={styles.resultText}>{t('vennEmpty')}</Text>
          ) : both.length > 0 ? (
            <Text style={[styles.resultText, styles.resultStrong]}>
              {t('rootFound')} 「{both.map((v) => t('v_' + v)).join(t('sep'))}」
            </Text>
          ) : (
            <Text style={styles.resultText}>{t('noRoot')}</Text>
          )}
        </View>
        {both.length === 0 && hintValue && me.length > 0 && (
          <View style={styles.hint}>
            <Text style={styles.hintText}>{t('hintQ').replace('{v}', t('v_' + hintValue))}</Text>
            <Pressable testID="hint-yes" style={styles.smallBtn} onPress={() => setMe([...me, hintValue])} accessibilityRole="button" accessibilityLabel={t('hintYes')}>
              <Text style={styles.smallBtnText}>{t('hintYes')}</Text>
            </Pressable>
          </View>
        )}
      </View>

      <Pressable
        testID="to-words-button"
        style={({ pressed }) => [styles.btn, both.length === 0 && styles.btnMuted, pressed && { opacity: 0.85 }]}
        onPress={() => { if (both.length) setRootPick(both[0]); setTab('words'); }}
        accessibilityRole="button"
        accessibilityLabel={t('toWords')}
      >
        <Text style={styles.btnText}>{t('toWords')}</Text>
      </Pressable>
      <Pressable testID="reset-cards" style={styles.ghostBtn} onPress={() => { setMe([]); setThem([]); setScenario(null); setCustomOpinion(''); }} accessibilityRole="button" accessibilityLabel={t('resetCards')}>
        <Text style={styles.ghostText}>{t('resetCards')}</Text>
      </Pressable>
    </>
  );

  const renderToge = () => (
    <>
      <Text style={styles.title}>{t('togeTitle')}</Text>
      <Text style={styles.sub}>{t('togeSub')}</Text>

      <View style={[styles.card, { alignItems: 'center' }]}>
        <View style={styles.bubble} testID="toge-bubble">
          <Text style={styles.bubbleText}>{t('togeName')}「{bubble}」</Text>
        </View>
        <Togemaru score={score} bloom={bloom} anim={bloomAnim} />
        <Text style={[styles.score, { color: meterColor }]} testID="toge-score">{t('togeScore')} {score}</Text>
        <View style={styles.bar}>
          <View style={[styles.barFill, { width: score + '%', backgroundColor: meterColor }]} />
        </View>
        {peak - score >= 10 && (
          <Text style={styles.drop} testID="toge-drop">{t('togeScore')} {peak} → {score} 🌿 {t('drop')}</Text>
        )}
      </View>

      <Text style={styles.section}>{t('draftLabel')}</Text>
      <TextInput
        testID="draft-input"
        value={draft}
        onChangeText={setDraft}
        placeholder={t('draftPh')}
        placeholderTextColor="#8aa79e"
        multiline
        accessibilityLabel={t('draftLabel')}
        style={[styles.input, styles.draft]}
      />
      <View style={styles.row}>
        <Pressable testID="sample-toge" style={styles.smallBtn} onPress={() => { setDraft(t('sampleToge')); }} accessibilityRole="button" accessibilityLabel={t('trySample')}>
          <Text style={styles.smallBtnText}>🌵 {t('trySample')}</Text>
        </Pressable>
        <Pressable testID="clear-draft" style={[styles.smallBtn, styles.smallBtnLight]} onPress={() => { setDraft(''); setPeak(0); }} accessibilityRole="button" accessibilityLabel={t('clear')}>
          <Text style={[styles.smallBtnText, { color: C.primary }]}>{t('clear')}</Text>
        </Pressable>
      </View>

      {draft.trim().length > 0 && (
        <View style={styles.card} testID="toge-preview">
          <Text style={styles.label}>{t('previewLabel')}</Text>
          {hasHits ? (
            <Text style={styles.previewText}>
              {segs.map((s, i) => (
                <Text key={i} style={s.hit ? styles.hit : null}>{s.text}</Text>
              ))}
            </Text>
          ) : (
            <Text style={styles.previewText}>{t('noHits')} 🌿</Text>
          )}
        </View>
      )}

      <Pressable testID="find-words" style={styles.btn} onPress={() => setTab('words')} accessibilityRole="button" accessibilityLabel={t('findWords')}>
        <Text style={styles.btnText}>{t('findWords')}</Text>
      </Pressable>
    </>
  );

  const renderWords = () => (
    <>
      <Text style={styles.title}>{t('wordsTitle')}</Text>
      <Text style={styles.sub}>{t('wordsSub')}</Text>

      <Text style={styles.section}>{t('pickRoot')}</Text>
      {both.length === 0 && (
        <View style={styles.note}>
          <Text style={styles.noteText}>{t('noRootNote')}</Text>
          <Pressable testID="go-root" style={[styles.smallBtn, styles.smallBtnLight]} onPress={() => setTab('root')} accessibilityRole="button" accessibilityLabel={t('goRoot')}>
            <Text style={[styles.smallBtnText, { color: C.primary }]}>{t('goRoot')}</Text>
          </Pressable>
        </View>
      )}
      <View style={styles.chips}>
        {candidates.map((v) => (
          <Chip key={v} testID={'root-' + v} label={'🤝 ' + t('v_' + v)} selected={root === v} color={C.primary} onPress={() => setRootPick(v)} />
        ))}
      </View>

      <Text style={styles.small}>{t('ngLabel')}</Text>
      <View style={styles.ng} testID="ng-text">
        <Text style={styles.ngText}>{ngText}</Text>
      </View>

      <Text style={styles.section}>{t('okLabel')}</Text>
      {phrases.map((p, i) => (
        <View key={i} style={styles.ok} testID={'phrase-' + (i + 1)}>
          <Text style={styles.okText} selectable>{p}</Text>
          <View style={styles.row}>
            <Pressable testID={'copy-' + (i + 1)} style={styles.smallBtn} onPress={() => copyText(p)} accessibilityRole="button" accessibilityLabel={t('copy')}>
              <Ionicons name="copy-outline" size={16} color="#fff" />
              <Text style={[styles.smallBtnText, { marginLeft: 6 }]}>{t('copy')}</Text>
            </Pressable>
            <Pressable testID={'measure-' + (i + 1)} style={[styles.smallBtn, styles.smallBtnLight]} onPress={() => { setDraft(p); setTab('toge'); }} accessibilityRole="button" accessibilityLabel={t('measure')}>
              <Text style={[styles.smallBtnText, { color: C.primary }]}>🌵 {t('measure')}</Text>
            </Pressable>
          </View>
        </View>
      ))}
    </>
  );

  const TABS = [
    { key: 'root', icon: 'leaf-outline', label: t('tabRoot') },
    { key: 'toge', icon: 'speedometer-outline', label: t('tabToge') },
    { key: 'words', icon: 'chatbubble-ellipses-outline', label: t('tabWords') },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <View style={styles.logo}>
          <View style={[styles.logoCircle, { backgroundColor: 'rgba(124,196,154,0.8)', left: 0 }]} />
          <View style={[styles.logoCircle, { backgroundColor: 'rgba(242,167,184,0.8)', left: 14 }]} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.appName}>Common Root</Text>
          <Text style={styles.tagline} numberOfLines={1}>{t('tagline')}</Text>
        </View>
        <Pressable testID="lang-switch" onPress={switchLang} style={styles.lang} accessibilityRole="button" accessibilityLabel={t('langA11y')}>
          <Text style={[styles.langText, lang === 'ja' && styles.langOn]}>日本語</Text>
          <Text style={styles.langText}> / </Text>
          <Text style={[styles.langText, lang === 'en' && styles.langOn]}>EN</Text>
        </Pressable>
      </View>

      <ScrollView key={tab} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {tab === 'root' && renderRoot()}
        {tab === 'toge' && renderToge()}
        {tab === 'words' && renderWords()}
      </ScrollView>

      {toast ? (
        <View style={styles.toast} testID="toast" pointerEvents="none">
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}

      <View style={styles.tabbar}>
        {TABS.map((tb) => {
          const on = tab === tb.key;
          return (
            <Pressable key={tb.key} testID={'tab-' + tb.key} style={styles.tab} onPress={() => setTab(tb.key)} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={tb.label}>
              <Ionicons name={tb.icon} size={22} color={on ? C.primary : '#8aa79e'} />
              <Text style={[styles.tabText, on && { color: C.primary, fontWeight: '700' }]}>{tb.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#f8f5ec', borderBottomWidth: 1, borderBottomColor: '#dde9e3' },
  logo: { width: 40, height: 26, marginRight: 10 },
  logoCircle: { position: 'absolute', top: 0, width: 26, height: 26, borderRadius: 13 },
  appName: { fontSize: 18, fontWeight: '800', color: C.text },
  tagline: { fontSize: 12, color: C.sub },
  lang: { flexDirection: 'row', alignItems: 'center', minHeight: 44, paddingHorizontal: 12, borderRadius: 22, backgroundColor: C.chip },
  langText: { fontSize: 13, color: C.sub },
  langOn: { color: C.primary, fontWeight: '800' },
  scroll: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: '800', color: C.text, marginBottom: 4 },
  sub: { fontSize: 14, color: C.sub, lineHeight: 20, marginBottom: 14 },
  card: { backgroundColor: C.card, borderRadius: 18, padding: 14, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
  label: { fontSize: 13, color: C.sub, marginBottom: 6, fontWeight: '600' },
  small: { fontSize: 12, color: C.sub, marginBottom: 6 },
  section: { fontSize: 15, fontWeight: '700', color: C.text, marginBottom: 8, marginTop: 4 },
  input: { backgroundColor: '#f4faf7', borderRadius: 12, borderWidth: 1, borderColor: '#cfe3db', paddingHorizontal: 12, paddingVertical: 10, fontSize: 15, color: C.text, minHeight: 44 },
  draft: { minHeight: 90, textAlignVertical: 'top', backgroundColor: '#fff', marginBottom: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  chip: { minHeight: 44, paddingHorizontal: 14, borderRadius: 22, backgroundColor: C.chip, justifyContent: 'center', marginRight: 8, marginBottom: 8 },
  chipText: { fontSize: 14, color: C.text },
  chipTextOn: { color: '#fff', fontWeight: '700' },
  venn: { width: 280, height: 160, alignSelf: 'center' },
  circle: { position: 'absolute', top: 5, width: 150, height: 150, borderRadius: 75 },
  vcol: { position: 'absolute', top: 0, bottom: 0, justifyContent: 'center', alignItems: 'center' },
  vside: { fontSize: 12, fontWeight: '700', color: C.text, textAlign: 'center', marginVertical: 2 },
  vboth: { backgroundColor: C.primary, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4, marginVertical: 2, maxWidth: 84 },
  vbothText: { fontSize: 11, fontWeight: '800', color: '#fff', textAlign: 'center' },
  legend: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  dot: { width: 12, height: 12, borderRadius: 6, marginRight: 6 },
  legendText: { fontSize: 13, color: C.sub },
  result: { backgroundColor: '#f4faf7', borderRadius: 14, padding: 12, marginTop: 12 },
  resultText: { fontSize: 14, color: C.text, textAlign: 'center', lineHeight: 20 },
  resultStrong: { fontWeight: '800', color: C.primary, fontSize: 16 },
  hint: { marginTop: 10, backgroundColor: '#fff8e8', borderRadius: 14, padding: 12 },
  hintText: { fontSize: 14, color: C.text, marginBottom: 8, lineHeight: 20 },
  btn: { backgroundColor: C.primary, minHeight: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', marginTop: 6, paddingHorizontal: 16 },
  btnMuted: { backgroundColor: '#7fae9f' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  ghostBtn: { minHeight: 44, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  ghostText: { color: C.primary, fontSize: 14, fontWeight: '600' },
  row: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 },
  smallBtn: { flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center', minHeight: 44, paddingHorizontal: 16, borderRadius: 22, backgroundColor: C.primary, marginRight: 8, marginBottom: 6 },
  smallBtnLight: { backgroundColor: C.chip },
  smallBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  bubble: { backgroundColor: '#f4faf7', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 6, borderWidth: 1, borderColor: '#dde9e3' },
  bubbleText: { fontSize: 14, color: C.text, textAlign: 'center' },
  cactus: { width: 140, height: 170, marginVertical: 4 },
  spike: { position: 'absolute', width: 13, height: 3, borderRadius: 2, backgroundColor: '#2d4a3a' },
  arm: { position: 'absolute', width: 18, borderRadius: 9 },
  body: { position: 'absolute', left: 50, bottom: 34, width: 40, height: 100, borderRadius: 20 },
  eye: { position: 'absolute', top: 36, width: 6, height: 6, borderRadius: 3, backgroundColor: '#2d4a3a' },
  smile: { position: 'absolute', top: 46, left: 13, width: 14, height: 7, borderWidth: 2, borderTopWidth: 0, borderColor: '#2d4a3a', borderBottomLeftRadius: 7, borderBottomRightRadius: 7 },
  frown: { position: 'absolute', top: 48, left: 13, width: 14, height: 7, borderWidth: 2, borderBottomWidth: 0, borderColor: '#2d4a3a', borderTopLeftRadius: 7, borderTopRightRadius: 7 },
  cheek: { position: 'absolute', top: 44, width: 6, height: 6, borderRadius: 3, backgroundColor: C.pink },
  pot: { position: 'absolute', left: 40, bottom: 0, width: 60, height: 36, borderRadius: 6, backgroundColor: C.pot },
  potRim: { position: 'absolute', left: 34, bottom: 30, width: 72, height: 10, borderRadius: 4, backgroundColor: '#c9784d' },
  flower: { position: 'absolute', left: 55, bottom: 122, fontSize: 26 },
  score: { fontSize: 20, fontWeight: '800', marginTop: 4 },
  bar: { width: '100%', height: 14, borderRadius: 7, backgroundColor: '#e8eeeb', overflow: 'hidden', marginTop: 8 },
  barFill: { height: '100%', borderRadius: 7 },
  drop: { marginTop: 10, fontSize: 15, fontWeight: '700', color: C.primary },
  previewText: { fontSize: 15, color: C.text, lineHeight: 22 },
  hit: { color: C.danger, fontWeight: '800', backgroundColor: '#fde8e1' },
  note: { backgroundColor: '#fff8e8', borderRadius: 14, padding: 12, marginBottom: 10 },
  noteText: { fontSize: 13, color: C.text, marginBottom: 8, lineHeight: 19 },
  ng: { backgroundColor: '#fde8e1', borderRadius: 12, padding: 12, marginBottom: 14 },
  ngText: { fontSize: 14, color: '#9a4a30', textDecorationLine: 'line-through' },
  ok: { backgroundColor: C.card, borderRadius: 14, padding: 12, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: C.primary },
  okText: { fontSize: 15, color: C.text, lineHeight: 23, marginBottom: 6 },
  toast: { position: 'absolute', left: 24, right: 24, bottom: 90, backgroundColor: C.text, borderRadius: 14, padding: 12, alignItems: 'center' },
  toastText: { color: '#fff', fontSize: 14, fontWeight: '600', textAlign: 'center' },
  tabbar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#dde9e3' },
  tab: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center' },
  tabText: { fontSize: 12, color: '#6f8f85', marginTop: 2 },
});
