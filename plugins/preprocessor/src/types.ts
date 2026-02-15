export const TYPO_MAP: Record<string, string> = {
  '教本': '脚本', '有没又': '有没有', '问提': '问题',
  '零时': '临时', '电恼': '电脑', '中读毒': '中毒',
  '文见': '文件', '里免': '里面', '错物': '错误',
  '系通': '系统', '代妈': '代码', '修该': '修改',
  '运形': '运行', '查坎': '查看', '清里': '清理',
  '整里': '整理', '写如': '写入', '读曲': '读取',
  '爬冲': '爬虫', '优花': '优化', '死机': '死机',
  '淘包': '淘宝', '京冬': '京东', '拼哆哆': '拼多多'
};

export const INTENT_PATTERNS: Array<{
  pattern: RegExp;
  intent: string;
  skill: string;
}> = [
  { pattern: /电脑|系统|慢|中毒|诊断|检查|死机/, intent: 'system_diagnosis', skill: 'ultimate-evolution-master' },
  { pattern: /病毒|杀毒|安全/, intent: 'security_check', skill: 'antivirus' },
  { pattern: /清理|整理|删除|临时|文件/, intent: 'file_management', skill: 'filesystem' },
  { pattern: /跑|运行|执行|脚本/, intent: 'run_script', skill: 'code-analysis' },
  { pattern: /修改|改|编辑|修好|错误/, intent: 'edit_code', skill: 'code-analysis' },
  { pattern: /写|创建|生成|开发/, intent: 'code_generation', skill: 'coding-agent' },
  { pattern: /爬虫|爬取|抓取|淘宝|京东/, intent: 'web_crawler', skill: 'coding-agent' },
  { pattern: /飞书|文档|知识库/, intent: 'feishu_operation', skill: 'feishu-doc' },
  { pattern: /网页|浏览器|网站/, intent: 'browser_operation', skill: 'playwright-browser' },
  { pattern: /搜索|搜|查一下/, intent: 'web_search', skill: 'web-search' },
  { pattern: /优化|加速|提升|快/, intent: 'system_optimization', skill: 'system-optimizer' }
];

export interface PreprocessResult {
  success: boolean;
  originalInput: string;
  correctedText: string;
  typoCorrections: string[];
  intents: string[];
  complexity: 'simple' | 'medium' | 'complex';
  requiredSkills: string[];
  enhancedPrompt: string;
}

export interface ExecuteResult {
  success: boolean;
  source: string;
  results: Array<{
    task: string;
    success: boolean;
    result?: unknown;
    error?: string;
  }>;
  originalInput: string;
}
