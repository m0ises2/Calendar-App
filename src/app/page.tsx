import { auth } from "@/auth";
import Dashboard from "@/components/Dashboard";
import SignInPage from "@/components/SignInPage";

export default async function Home() {
  const session = await auth();

  if (!session) {
    return <SignInPage />;
  }

  return <Dashboard />;
}
