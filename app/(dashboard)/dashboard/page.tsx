export const instant = false;

import { getCurrentUser } from "@/lib/auth-session";

import Card from "@/components/ui/card";
import { AccountMenu } from "@/components/auth/account-menu";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) return null;

  return (
    <main className="min-h-screen bg-muted/40 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">
            Dashboard
            </h1>
            <p className="text-muted-foreground">
            Welcome back, {user.name}!
            </p>
        </div>

        <AccountMenu
            name={user.name}
            email={user.email}
        />
        </header>

        <Card>
          <Card.Header>
            <Card.Title>Account information</Card.Title>
          </Card.Header>

          <Card.Content className="space-y-2">
            <p>
              <span className="font-medium">Name:</span> {user.name}
            </p>

            <p>
              <span className="font-medium">Email:</span> {user.email}
            </p>
          </Card.Content>
        </Card>
      </div>
    </main>
  );
}
