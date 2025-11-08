import { FileText, Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const Reports = () => {
  const mockReports = [
    { id: 1, name: "Security Audit - January 2025", date: "2025-01-15", type: "Full Audit" },
    { id: 2, name: "Password Analysis Report", date: "2025-01-10", type: "Password" },
    { id: 3, name: "Phishing Detection Summary", date: "2025-01-08", type: "Phishing" },
    { id: 4, name: "Code Security Scan", date: "2025-01-05", type: "Code" },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Reports</h1>
        <p className="text-muted-foreground">View and manage your security reports</p>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/30">
              <tr>
                <th className="text-left p-4 text-sm font-medium">Report Name</th>
                <th className="text-left p-4 text-sm font-medium">Type</th>
                <th className="text-left p-4 text-sm font-medium">Date</th>
                <th className="text-right p-4 text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockReports.map((report) => (
                <tr key={report.id} className="border-t border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-primary/10">
                        <FileText className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium">{report.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded text-xs font-medium bg-secondary/20 text-secondary">
                      {report.type}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">{report.date}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
