import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Lock, Unlock, Key, Copy, Download } from "lucide-react";
import { toast } from "sonner";

const Encryption = () => {
  const [mode, setMode] = useState<"encrypt" | "decrypt">("encrypt");
  const [algorithm, setAlgorithm] = useState("AES-256");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleEncrypt = () => {
    // Mock encryption
    setOutput(btoa(input));
    toast.success("Content encrypted successfully");
  };

  const handleDecrypt = () => {
    // Mock decryption
    try {
      setOutput(atob(input));
      toast.success("Content decrypted successfully");
    } catch {
      toast.error("Failed to decrypt - invalid input");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Output copied to clipboard");
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Encryption & Decryption</h1>
        <p className="text-muted-foreground">Secure your data with industry-standard encryption</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="glass-card p-6 rounded-xl space-y-4">
          <h2 className="text-xl font-bold">Input</h2>
          
          <div className="flex gap-3">
            <Button
              onClick={() => setMode("encrypt")}
              variant={mode === "encrypt" ? "default" : "outline"}
              className="flex-1"
            >
              <Lock className="w-4 h-4 mr-2" />
              Encrypt
            </Button>
            <Button
              onClick={() => setMode("decrypt")}
              variant={mode === "decrypt" ? "default" : "outline"}
              className="flex-1"
            >
              <Unlock className="w-4 h-4 mr-2" />
              Decrypt
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Algorithm</label>
            <Select value={algorithm} onValueChange={setAlgorithm}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="AES-256">AES-256-GCM</SelectItem>
                <SelectItem value="AES-192">AES-192-GCM</SelectItem>
                <SelectItem value="AES-128">AES-128-GCM</SelectItem>
                <SelectItem value="RSA-2048">RSA-2048</SelectItem>
                <SelectItem value="RSA-4096">RSA-4096</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Content</label>
            <Textarea
              placeholder={mode === "encrypt" ? "Enter text to encrypt..." : "Enter encrypted text..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[200px] font-mono text-sm"
            />
          </div>

          <Button
            onClick={mode === "encrypt" ? handleEncrypt : handleDecrypt}
            className="w-full"
            disabled={!input}
          >
            {mode === "encrypt" ? "Encrypt" : "Decrypt"}
          </Button>
        </div>

        {/* Output Section */}
        <div className="glass-card p-6 rounded-xl space-y-4">
          <h2 className="text-xl font-bold">Output</h2>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Result</label>
            <Textarea
              placeholder="Output will appear here..."
              value={output}
              readOnly
              className="min-h-[200px] font-mono text-sm bg-muted/30"
            />
          </div>

          <div className="flex gap-3">
            <Button onClick={handleCopy} variant="outline" className="flex-1" disabled={!output}>
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
            <Button variant="outline" className="flex-1" disabled={!output}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>

          {/* Key Management */}
          <div className="pt-4 border-t border-border/50 space-y-3">
            <h3 className="text-sm font-medium">Key Management</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">
                <Key className="w-4 h-4 mr-2" />
                Generate
              </Button>
              <Button variant="outline" size="sm">
                Import
              </Button>
              <Button variant="outline" size="sm">
                Export
              </Button>
              <Button variant="outline" size="sm">
                Rotate
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="glass-card p-4 rounded-xl">
        <p className="text-sm text-muted-foreground">
          <strong>Security Note:</strong> All encryption happens locally in your browser. 
          Your data never leaves your device. Make sure to securely store your encryption keys.
        </p>
      </div>
    </div>
  );
};

export default Encryption;
