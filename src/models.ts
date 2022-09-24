
export interface ModelInfo {
  id: string // short unique key
  year: string // shown on the big badge
  name: string
  company: string
  size: string
  hfId: string // Hugging Face model ID (must have ONNX weights)
  dtype: 'q4' | 'q8' | 'fp32' | 'fp16' | 'q4f16'
  color: string // Tailwind classes for the era color
}
