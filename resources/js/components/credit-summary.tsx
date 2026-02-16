import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { ReactNode } from "react"
import { TrendingUp, TrendingDown } from "lucide-react"

interface CreditSummaryProps {
  title: string
  value: string | number
  description?: string
  icon?: ReactNode
  trend?: {
    value: number
    isPositive: boolean
  }
  index?: number // New prop for staggered animation
}

export function LightShimmerPremiumCard({
  title,
  value,
  description,
  icon,
  trend,
  index = 0
}: CreditSummaryProps) {
  const isWarning = title.toLowerCase().includes("overdue");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="relative h-full w-full group"
    >
      {/* Dynamic Background Glow */}
      <div className={`absolute -inset-1 rounded-[2.2rem] blur-2xl opacity-0 group-hover:opacity-40 transition duration-500 ${
        isWarning ? 'bg-rose-300' : 'bg-amber-200'
      }`} />

      <Card className="relative h-full flex flex-col overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-shadow duration-500 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
        
        {/* Animated Light Reflection (Shimmer) */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-[linear-gradient(110deg,transparent,40%,rgba(255,255,255,0.8),50%,rgba(255,255,255,1),60%,rgba(255,255,255,0.8),transparent)] bg-[length:200%_100%] animate-shimmer" />

        <CardHeader className="relative flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            {title}
          </CardTitle>
          <div className={`flex items-center justify-center w-10 h-10 rounded-2xl bg-white border shadow-sm ring-4 transition-all duration-500 ${
            isWarning 
              ? 'border-rose-100 text-rose-500 ring-rose-50/50 group-hover:scale-110' 
              : 'border-amber-100 text-amber-600 ring-amber-50/30 group-hover:scale-110'
          }`}>
            {icon}
          </div>
        </CardHeader>

        <CardContent className="relative flex-1 flex flex-col justify-end">
          <div className="text-3xl font-black tracking-tight text-slate-900 leading-none mb-3">
            {value}
          </div>
          
          <div className="flex items-center gap-2 min-h-[24px]">
            {trend && (
              <div className={`flex items-center gap-0.5 px-2 py-0.5 rounded-lg text-[10px] font-bold border ${
                trend.isPositive 
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-600' 
                  : 'bg-rose-50 border-rose-100 text-rose-600'
              }`}>
                {trend.isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {trend.value}%
              </div>
            )}
            {description && (
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-tight">
                {description}
              </span>
            )}
          </div>
        </CardContent>

        {/* The "Premium" Finish Line */}
        <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-current to-transparent opacity-30 ${
          isWarning ? 'text-rose-400' : 'text-amber-400'
        }`} />
      </Card>
    </motion.div>
  )
}