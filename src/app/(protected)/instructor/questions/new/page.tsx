import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CreateQuestionForm from "./CreateQuestionForm";

export default async function NewQuestionPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || !["instructor", "admin"].includes(profile.role)) {
    redirect("/dashboard");
  }

  const { data: courses } = await supabase
    .from("courses")
    .select("id, title, level")
    .order("level");

  return <CreateQuestionForm courses={courses ?? []} userId={user.id} />;
}