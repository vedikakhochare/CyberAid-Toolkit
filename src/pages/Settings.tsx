import { Key, Bell, Shield, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

const Settings = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="space-y-6">
        {/* Account Settings */}
        <div className="glass-card p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <User className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Account Settings</h2>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="user@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input placeholder="username" />
            </div>
            <Button>Save Changes</Button>
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-card p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Security Alerts</p>
                <p className="text-sm text-muted-foreground">Get notified of security issues</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Scan Complete</p>
                <p className="text-sm text-muted-foreground">Notifications when scans finish</p>
              </div>
              <Switch />
            </div>
          </div>
        </div>

        {/* API Keys */}
        <div className="glass-card p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <Key className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">API Keys</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded bg-muted/30">
              <div className="font-mono text-sm">sk_test_••••••••••••••••</div>
              <Button variant="outline" size="sm">Regenerate</Button>
            </div>
            <Button variant="outline">
              <Key className="w-4 h-4 mr-2" />
              Create New Key
            </Button>
          </div>
        </div>

        {/* Security */}
        <div className="glass-card p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Security</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Switch />
            </div>
            <Button variant="outline">Change Password</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
