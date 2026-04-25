import { twJoin } from "tailwind-merge";
import { UserMenu } from "@/components/user-menu";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <UserMenu/>
    </div>
  );
}
