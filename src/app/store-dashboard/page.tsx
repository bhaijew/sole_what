import { redirect } from "next/navigation";

export default function StoreDashboardDisabledPage() {
  redirect("/dashboard");
}
