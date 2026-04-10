# PORUTE コーポレートサイト — Claude Code 作業メモ

## プロジェクト概要

**クライアント**: 有限会社ポルテ（PORUTE.ltd）  
**所在地**: 〒769-2704 香川県さぬき市津田町津田1072-7  
**TEL**: 0879-25-7800 / **FAX**: 0879-25-7801  
**事業**: 現場の悩みを解決する縫製メーカー。アラミド繊維・ステンレス内蔵防護着の開発・製造。  
**公式サイト**: https://www.porute.com/  
**ネットショップ**: https://sus-k.jp/

## 参考サイト

- **TKS（tks-gifu.jp）**: レイアウト・セクション構成の参考
- **sus-k.jp**: 製品カテゴリ構成・製品ラインナップの配色・雰囲気の参考

---

## 技術スタック

```
Next.js App Router（TypeScript）
CSS Modules（Tailwindは不使用）
フォント: Barlow Condensed + Noto Sans JP（Google Fonts）
SVG: インラインJSX（外部ファイルなし）
```

## プロジェクト構成

```
porute-site/
├── src/
│   ├── app/
│   │   ├── layout.tsx       ← <html> + TopBar + Header + Footer
│   │   ├── page.tsx         ← セクションを並べるトップページ
│   │   └── globals.css      ← リセット・CSS変数・フォント読み込み
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopBar.tsx / .module.css
│   │   │   ├── Header.tsx / .module.css   ← 'use client'（ハンバーガー対応予定）
│   │   │   └── Footer.tsx / .module.css
│   │   └── sections/
│   │       ├── Hero.tsx         ← 92vhヒーロー・SVGデコ・スクロールライン
│   │       ├── Technology.tsx   ← 左右交互3技術紹介
│   │       ├── Stats.tsx        ← 4列ダークグリッド
│   │       ├── News.tsx         ← 3列ニュースカード
│   │       ├── Message.tsx      ← Why Porute
│   │       ├── Products.tsx     ← 5列製品ストリップ（ホバーズーム）
│   │       └── CtaBanner.tsx    ← ブルーCTAバー
│   └── lib/
│       └── data.ts          ← 全テキスト・リンク・データ定数
```

---

## デザインシステム

### カラー

| 用途 | 値 |
|---|---|
| メインブルー | `#1d6fd6` |
| ホバーブルー | `#1558b0` |
| ダークネイビー（深） | `#0a1e35` |
| ダークネイビー（中） | `#0f2a4a` |
| フッター背景 | `#061528` |
| ライトブルー（アクセント） | `#60a5fa` |
| 背景グレー | `#f8fafc` |
| ボーダー | `#e2e8f0` |
| テキストミュート | `#64748b` / `#94a3b8` |

### フォント

```css
/* 英字見出し */
font-family: 'Barlow Condensed', sans-serif;
font-weight: 700 or 900;
letter-spacing: 2px〜6px;
text-transform: uppercase;

/* 日本語本文 */
font-family: 'Noto Sans JP', sans-serif;
font-weight: 300（細め）or 400;
line-height: 2.2;
```

### デザイン原則

- 白ベース＋ブルーアクセントで清潔感
- セクションタイトルは **英字大文字（Barlow Condensed）+ 日本語サブ（Noto Sans JP）** の2段セット
- ゴーストテキスト（薄い大文字）を背景に配置してTKSスタイルを演出
- ボタンは角丸なしの四角（CTAは塗り、サブは線のみ）
- ホバー時は `background` 色変化 or `border-color` 変化でシンプルに

---

## セクション構成と完成状況

| # | セクション | コンポーネント | 状態 |
|---|---|---|---|
| 1 | 上部ユーティリティバー | `TopBar.tsx` | ✅ 完成 |
| 2 | スティッキーナビ | `Header.tsx` | ✅ 完成（ハンバーガー未実装） |
| 3 | フルスクリーンヒーロー | `Hero.tsx` | ✅ 完成 |
| 4 | テクノロジー（左右交互） | `Technology.tsx` | ✅ 完成 |
| 5 | スタッツ帯 | `Stats.tsx` | ✅ 完成 |
| 6 | ニュース3列 | `News.tsx` | ✅ 完成 |
| 7 | メッセージ | `Message.tsx` | ✅ 完成 |
| 8 | 製品ラインナップ（5列） | `Products.tsx` | ✅ 完成 |
| 9 | CTAバー | `CtaBanner.tsx` | ✅ 完成 |
| 10 | フッター | `Footer.tsx` | ✅ 完成 |

---

## コンテンツデータ（data.ts に集約済み）

### 会社情報
- キャッチコピー: 「現場の悩みを解決する縫製メーカー」
- 英語コピー: "SOLVING FIELD RISKS TOGETHER"
- 創業からアラミド繊維20年以上の実績

### 技術3本柱
1. **Pierce Proof**（突き刺し防止）— 特許取得済3D自動縫製
2. **Cut & Heat**（耐切創・耐熱）— アラミド繊維、400℃対応
3. **Stainless Guard**（ステンレス防護）— 世界初SUS304、2000bar対応・特許申請中

### 数字（Stats）
- 20年以上：アラミド繊維の製造実績
- 2000bar：超高圧ウォータージェット対応
- 400℃：アラミド耐熱性能
- 特許：自動縫製技術・申請中

### 製品カテゴリ（sus-k.jpリンク付き）
1. ステンレス内蔵防護具（ネイビー）
2. 耐針手袋・防水インスリンガード（ダークティール）
3. 耐突刺手袋 GABA'SP（ダークパープル）
4. 耐切創・耐熱アラミド（ダークレッド）
5. サスケレイズ・サスケ長靴（ダークワイン）

### ニュース（最新3件）
- 2025.06.16：日経新聞に掲載
- 2025.05.07：サスケインナーネックガード発売開始
- 2025.03.10：四国新聞に掲載

---

## 今後の作業リスト（TODOの例）

- [x] ハンバーガーメニュー実装（Header.tsx、モバイル対応）
- [ ] 実際の製品画像を差し込む（Heroビジュアル、Productsカード）
- [ ] 各製品詳細ページ作成（`/product/[slug]`）
- [ ] お問い合わせページ（`/contact`）フォーム実装
- [ ] 会社概要ページ（`/company`）
- [ ] カタログ一覧ページ（`/catalog`）
- [ ] SEO対応（`metadata` / OGP設定）
- [ ] アニメーション追加（スクロールトリガー）
- [ ] レスポンシブ対応の確認・修正

---

## 作業するときの注意

- `data.ts` のデータを変更すれば全セクションに反映される設計
- CSS Modulesのクラス名は各コンポーネントファイルと同名の `.module.css` を参照
- `'use client'` は最小限に（現状 `Header.tsx` のみ）
- 新しいページを追加するときは `src/app/` 配下にディレクトリを切る（App Router）
