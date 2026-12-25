import { redirect } from "next/navigation";

export default function ChatThreadDisabledPage() {
  redirect("/dashboard/chat");
}
