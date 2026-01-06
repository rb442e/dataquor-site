import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { Navbar, Footer, Section } from "@/components/ui";
import { User, Settings, LogOut, LayoutDashboard, FileText, Bell } from "lucide-react";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const user = session.user;

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20 min-h-screen">
        <Section variant="dark" className="py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold font-display">
                Welcome back, {user?.name?.split(" ")[0] || "there"}!
              </h1>
              <p className="text-muted-foreground mt-1">{user?.email}</p>
            </div>
            <form action="/api/auth/signout" method="POST">
              <button
                type="submit"
                className="btn-secondary"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </form>
          </div>
        </Section>

        <Section variant="default">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Profile Card */}
            <div className="p-6 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-data-blue/20 flex items-center justify-center">
                  <User className="w-6 h-6 text-data-blue" />
                </div>
                <div>
                  <h2 className="font-semibold">Profile</h2>
                  <p className="text-sm text-muted-foreground">
                    Manage your account
                  </p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Name</span>
                  <span>{user?.name || "Not set"}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Email</span>
                  <span>{user?.email}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Role</span>
                  <span className="capitalize">
                    {(user as { role?: string })?.role || "User"}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-6 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-teal/20 flex items-center justify-center">
                  <LayoutDashboard className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h2 className="font-semibold">Quick Actions</h2>
                  <p className="text-sm text-muted-foreground">
                    Common tasks
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <Link
                  href="/contact"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Request a demo</span>
                </Link>
                <Link
                  href="/case-studies"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">View case studies</span>
                </Link>
                <Link
                  href="/blog"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Read insights</span>
                </Link>
              </div>
            </div>

            {/* Notifications */}
            <div className="p-6 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <h2 className="font-semibold">Notifications</h2>
                  <p className="text-sm text-muted-foreground">
                    Stay updated
                  </p>
                </div>
              </div>
              <div className="text-center py-8 text-muted-foreground text-sm">
                <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p>No new notifications</p>
              </div>
            </div>
          </div>

          {/* Tools Access */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Your Tools</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "Ops Control", href: "/tools/ops-control", status: "active" },
                { name: "Pricing Copilot", href: "/tools/pricing-copilot", status: "coming" },
                { name: "Supply Forecaster", href: "/tools/supply-forecaster", status: "coming" },
                { name: "Risk Radar", href: "/tools/risk-radar", status: "coming" },
              ].map((tool) => (
                <Link
                  key={tool.name}
                  href={tool.href}
                  className="p-4 rounded-xl border border-border bg-card hover:border-data-blue/50 transition-colors group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium group-hover:text-data-blue transition-colors">
                      {tool.name}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        tool.status === "active"
                          ? "bg-teal/20 text-teal"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {tool.status === "active" ? "Active" : "Coming Soon"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

