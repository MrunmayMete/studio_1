import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";
import type { Student, Teacher } from "@/lib/types";
import { Award, Star } from "lucide-react";

type LeaderboardTableProps = {
  data: (Student | Teacher)[];
};

export function LeaderboardTable({ data }: LeaderboardTableProps) {
  const sortedData = [...data].sort((a, b) => b.ecoPoints - a.ecoPoints);

  const RankIndicator = ({ rank }: { rank: number }) => {
    if (rank === 1) return <Award className="h-5 w-5 text-yellow-500" />;
    if (rank === 2) return <Award className="h-5 w-5 text-slate-400" />;
    if (rank === 3) return <Award className="h-5 w-5 text-amber-700" />;
    return <span className="font-mono text-sm text-muted-foreground">{rank}</span>;
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[50px]">Rank</TableHead>
          <TableHead>User</TableHead>
          <TableHead className="text-right">Eco Points</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedData.map((user, index) => (
          <TableRow key={user.id}>
            <TableCell className="font-medium">
              <div className="flex h-full items-center">
                <RankIndicator rank={index + 1} />
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={user.avatarUrl} />
                  <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{user.name}</div>
                  <div className="text-xs text-muted-foreground">{user.school}</div>
                </div>
              </div>
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-1 font-bold">
                 <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                 {user.ecoPoints.toLocaleString()}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
