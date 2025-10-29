import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { ReactNode } from "react"

interface StatsCardProps {
  title: string
  value: string
  description: string
  icon: ReactNode
  trend?: string
  action?: ReactNode
  badge?: ReactNode
}

export function StatsCard({ title, value, description, icon, trend, action, badge }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline justify-between">
          <div className="text-2xl font-bold">{value}</div>
          {badge}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        {trend && <p className="mt-2 text-xs font-medium text-primary">{trend}</p>}
        {action && <div className="mt-4">{action}</div>}
      </CardContent>
    </Card>
  )
}
