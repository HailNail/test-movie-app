import { Badge } from "./ui/badge";

interface DatailItemProps {
  label: string;
  value: string;
  highlight?: boolean;
}

export const DetailItem = ({
  label,
  value,
  highlight = false,
}: DatailItemProps) => (
  <div>
    <p className="text-sm font-medium text-muted-foreground">{label}</p>
    {highlight ? <Badge variant="destructive">{value}</Badge> : <p>{value}</p>}
  </div>
);
