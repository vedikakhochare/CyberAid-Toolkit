import { Shield, Lock, AlertTriangle, Activity } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { ScanRing } from "@/components/ScanRing";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Security Dashboard</h1>
        <p className="text-muted-foreground">Monitor your security tools and recent activity</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Shield}
          label="Passwords Analyzed"
          value="1,247"
          trend="+12% this week"
          trendUp
          variant="primary"
        />
        <StatCard
          icon={Lock}
          label="Files Encrypted"
          value="89"
          trend="+5% this week"
          trendUp
          variant="secondary"
        />
        <StatCard
          icon={AlertTriangle}
          label="Threats Detected"
          value="23"
          trend="-8% this week"
          trendUp
          variant="warning"
        />
        <StatCard
          icon={Activity}
          label="Code Scans"
          value="456"
          trend="+18% this week"
          trendUp
          variant="success"
        />
      </div>

      {/* Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 glass-card p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: "Password analyzed", tool: "Password Analyzer", time: "2 minutes ago", status: "success" },
              { action: "File encrypted", tool: "Encryption Tool", time: "15 minutes ago", status: "success" },
              { action: "URL scanned", tool: "Phishing Detector", time: "1 hour ago", status: "warning" },
              { action: "Code vulnerability found", tool: "Code Checker", time: "2 hours ago", status: "error" },
              { action: "Report generated", tool: "Reports", time: "3 hours ago", status: "success" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-medium">{item.action}</p>
                  <p className="text-sm text-muted-foreground">{item.tool}</p>
                </div>
                <div className="text-right">
                  <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                    item.status === "success" ? "bg-success/20 text-success" :
                    item.status === "warning" ? "bg-warning/20 text-warning" :
                    "bg-destructive/20 text-destructive"
                  }`}>
                    {item.status}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Scan Widget */}
        <div className="glass-card p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-4">System Status</h2>
          <div className="flex flex-col items-center justify-center py-8">
            <ScanRing status="scanning" size="lg" />
            <p className="mt-4 text-sm text-muted-foreground">Running security checks...</p>
            <div className="mt-6 w-full space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">System Health</span>
                <span className="text-success font-medium">Optimal</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Active Scans</span>
                <span className="font-medium">2</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Last Updated</span>
                <span className="font-medium">Just now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
