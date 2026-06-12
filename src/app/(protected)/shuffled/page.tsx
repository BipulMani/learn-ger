import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ShuffledQuestions from "./ShuffledQuestions";

export default async function ShuffledPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return <ShuffledQuestions userId={user.id} />;
}