import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export default function CodeBlock({ code, language = 'bash', title }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-2xl overflow-hidden border-2 border-cloud-border shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-cloud-surface border-b-2 border-cloud-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-bear-red/60" />
            <span className="w-3 h-3 rounded-full bg-bear-yellow/80" />
            <span className="w-3 h-3 rounded-full bg-bear-green/60" />
          </div>
          <span className="text-xs text-bear-text-muted font-code">{title || `file.${language}`}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-code text-bear-text-muted">{language}</span>
          <button onClick={handleCopy}
            className="p-1 rounded-lg hover:bg-cloud-hover text-bear-text-muted hover:text-bear-purple-dark transition-colors">
            {copied ? <Check size={14} className="text-bear-green-dark" /> : <Copy size={14} />}
          </button>
        </div>
      </div>
      <div className="p-4 overflow-x-auto bg-bear-text" style={{ borderRadius: '0 0 18px 18px' }}>
        <pre className="font-code text-[13px] leading-relaxed">
          <code className="text-bear-purple-light">{code.trim()}</code>
        </pre>
      </div>
    </div>
  )
}
