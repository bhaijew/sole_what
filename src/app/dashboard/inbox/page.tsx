import { redirect } from "next/navigation";

export default function InboxDisabledPage() {
  redirect("/dashboard/chat");
}
