import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";

export default function SummaryCard({ label, value, hint, icon: Icon }) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardDescription>{label}</CardDescription>
        {Icon && <Icon className="h-4 w-4 text-primary" aria-hidden="true" />}
      </CardHeader>
      <CardContent>
        <p className="truncate font-serif text-2xl font-semibold">{value}</p>
        {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      </CardContent>
    </Card>
  );
}
