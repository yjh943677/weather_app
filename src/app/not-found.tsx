import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CloudOff, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <CloudOff className="h-12 w-12 text-muted-foreground" />
      <h2 className="text-xl font-semibold">페이지를 찾을 수 없습니다</h2>
      <p className="text-center text-muted-foreground">
        요청하신 페이지가 존재하지 않습니다.
      </p>
      <Button asChild className="gap-2">
        <Link href="/">
          <Home className="h-4 w-4" />
          홈으로 돌아가기
        </Link>
      </Button>
    </div>
  );
}
