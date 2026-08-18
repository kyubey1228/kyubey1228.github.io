export type Project = {
  slug: string;
  number: string;
  title: string;
  description: string;
  period: string;
  role: string;
  team: string;
  tags: string[];
  tone: string;
  image: string;
  imageAlt: string;
  challenge: string;
  solution: string;
  outcome: string;
  responsibilities: string[];
};

export const projects: Project[] = [
  {
    slug: "ai-research-automation",
    number: "01",
    title: "AI RESEARCH\nAUTOMATION",
    description: "調査・記録業務の自動化システム",
    period: "2025 — PRESENT",
    role: "DESIGN / BACKEND / OPERATIONS",
    team: "ENGINEER 1 + REVIEWER 1",
    tags: ["TypeScript", "Node.js", "AI API", "GitHub Actions"],
    tone: "cloud",
    image: "/images/works/ai-automation.jpg",
    imageAlt: "夜の地球に広がる都市の光",
    challenge: "月約150件の調査と記録が手作業で行われ、1件につき30〜60分の作業時間を必要としていました。精度を保ちながら、担当者の負担と運用コストを下げる仕組みが求められていました。",
    solution: "GitHub Actionsを実行基盤とし、AI APIによるWeb調査、Notionへの結果保存、Slack通知までを一つのワークフローとして設計しました。既存のPython実装からTypeScriptへの移行も主導し、保守方法と運用コストを文書化しました。",
    outcome: "調査と記録に必要な時間を1件あたり約30秒まで短縮しました。手作業を大幅に削減するとともに、複数のインフラ構成を比較し、継続運用の判断材料を整備しました。",
    responsibilities: ["要件整理とアーキテクチャ設計", "調査ロジックと外部API連携の実装", "コードベースのTypeScript移行", "運用コスト試算とドキュメント作成"],
  },
  {
    slug: "saas-performance-optimization",
    number: "02",
    title: "SAAS PERFORMANCE\nOPTIMIZATION",
    description: "企業向けSaaSの性能改善",
    period: "2022 — 2024",
    role: "BACKEND / DATABASE",
    team: "ENGINEERS 15",
    tags: ["Ruby on Rails", "PostgreSQL", "Redis", "Datadog"],
    tone: "analytics",
    image: "/images/works/saas-performance.jpg",
    imageAlt: "暗いサーバールームに並ぶサーバーラック",
    challenge: "契約企業向け画面のお知らせ機能に約30秒の表示時間がかかり、日常的な操作の大きな待ち時間になっていました。",
    solution: "APMとN+1検知ツールの結果を照合してボトルネックを特定しました。APIのクエリを改善し、データベースインデックスの設計とキャッシュ導入を行いました。",
    outcome: "表示時間を約30秒から約7秒へ短縮し、約77%の改善を実現しました。月間1,000社以上のデータを扱う環境で、安定したレスポンスに貢献しました。",
    responsibilities: ["API設計とバックエンド開発", "APMを使ったボトルネック調査", "SQL・N+1クエリの改善", "インデックスとキャッシュの設計"],
  },
  {
    slug: "store-data-analytics",
    number: "03",
    title: "STORE DATA\nANALYTICS",
    description: "店舗データ分析・可視化ツール",
    period: "2025",
    role: "FULL-STACK / DATA",
    team: "ENGINEER 1",
    tags: ["Python", "TypeScript", "React", "PostgreSQL"],
    tone: "ai",
    image: "/images/works/data-analytics.jpg",
    imageAlt: "複数のグラフを表示したデータ分析ダッシュボード",
    challenge: "チェーン店舗ごとの売上幅の違いを比較できず、各店舗の強みや改善すべきポイントが把握しにくい状態でした。",
    solution: "店舗の売上平均と立地ごとの売上幅の推移を算出するデータ処理ロジックを設計しました。バックエンド処理からReactによる可視化画面まで、一人で一貫して開発しました。",
    outcome: "リアルタイム分析によって、店舗ごとの売上貢献度や特徴を比較できるようになり、データに基づいた改善検討を支援しました。",
    responsibilities: ["要件整理と分析指標の設計", "Pythonによるデータ処理", "バックエンドAPIの開発", "Reactによる分析画面の実装"],
  },
];
