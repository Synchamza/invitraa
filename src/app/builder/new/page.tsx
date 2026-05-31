import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import NewInviteForm from "./NewInviteForm";

export default async function NewBuilderPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return <NewInviteForm />;
}
