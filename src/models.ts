// Single source of truth for the model list.
// To add a model: add one entry here. Nothing else needs to change.

export interface ModelInfo {
  id: string // short unique key
  year: string // shown on the big badge
  name: string
  company: string
  size: string
  hfId: string // Hugging Face model ID (must have ONNX weights)
  dtype: 'q4' | 'q8' | 'fp32' | 'fp16' | 'q4f16'
  color: string // Tailwind classes for the era color
  funFact?: string // shown when the 💡 button is clicked
}

export const MODELS: ModelInfo[] = [
  {
    id: 'gpt2',
    year: '2019',
    name: 'GPT-2',
    company: 'OpenAI',
    size: '124M',
    hfId: 'Xenova/gpt2',
    dtype: 'q4',
    color: 'bg-stone-100 border-stone-400 text-stone-800',
    funFact: 'GPT-2 learned to write by reading 8 million web pages. Its makers first held back the biggest version because they worried it was too good at writing fake text.',
  },
  {
    id: 'opt',
    year: '2022',
    name: 'OPT-125M',
    company: 'Meta',
    size: '125M',
    hfId: 'Xenova/opt-125m',
    dtype: 'q4',
    color: 'bg-amber-100 border-amber-400 text-amber-900',
    funFact: 'OPT stands for "Open Pre-trained Transformer". Meta shared it freely so scientists everywhere could study how these models work.',
  },
  {
    id: 'smollm2',
    year: '2024',
    name: 'SmolLM2-360M',
    company: 'Hugging Face',
    size: '360M',
    hfId: 'HuggingFaceTB/SmolLM2-360M-Instruct',
    dtype: 'q4',
    color: 'bg-emerald-100 border-emerald-500 text-emerald-900',
    funFact: '"Smol" is internet slang for "small". This model was built to be tiny enough to run on a phone.',
  },
  {
    id: 'qwen',
    year: '2024',
    name: 'Qwen2.5-0.5B',
    company: 'Alibaba',
    size: '500M',
    hfId: 'onnx-community/Qwen2.5-0.5B-Instruct',
    dtype: 'q4',
    color: 'bg-sky-100 border-sky-500 text-sky-900',
    funFact: 'Qwen is short for "Tongyi Qianwen", which roughly means "truth from a thousand questions". It understands more than 29 languages.',
  },
]

export const PRESETS = [
  'The capital of France is',
  'Once upon a time, a robot',
  'The best way to learn something new is',
  '2 + 2 =',
  'Water boils at',
]

export const DEFAULT_SETTINGS = { maxNewTokens: 40, temperature: 0.7 }

// Short history facts for the timeline strip under the cards.
export const HISTORY = [
  { year: '2017', text: 'Google paper "Attention Is All You Need" introduces the Transformer.' },
  { year: '2018', text: 'OpenAI GPT-1 and Google BERT.' },
  { year: '2019', text: 'GPT-2 (OpenAI first held back the biggest version, calling it too risky).' },
  { year: '2020', text: 'GPT-3 (175 billion parameters).' },
  { year: 'Nov 2022', text: 'ChatGPT launches.' },
  { year: '2023', text: 'GPT-4, Meta Llama, open models grow.' },
  { year: '2024', text: 'Small open models (Qwen2.5, SmolLM2, Llama 3) run on a laptop.' },
]
