import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/ui/glass-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Upload, FileText, Trash2, Download, Loader2 } from "lucide-react";

interface Document {
  id: string;
  document_type: string;
  document_name: string;
  file_url: string;
  file_size: number;
  uploaded_at: string;
}

interface DocumentUploadProps {
  userId: string;
}

const DocumentUpload = ({ userId }: DocumentUploadProps) => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documentType, setDocumentType] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    fetchDocuments();
  }, [userId]);

  const fetchDocuments = async () => {
    try {
      // For now, use localStorage to simulate database
      const stored = localStorage.getItem(`documents_${userId}`);
      if (stored) {
        setDocuments(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error fetching documents:", error);
    }
  };

  const handleFileUpload = async () => {
    if (!selectedFile || !documentType) {
      toast({
        title: "Error",
        description: "Please select a file and document type",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    try {
      // For demo purposes, create a mock file URL
      const mockFileUrl = URL.createObjectURL(selectedFile);
      
      const newDocument: Document = {
        id: Date.now().toString(),
        document_type: documentType,
        document_name: selectedFile.name,
        file_url: mockFileUrl,
        file_size: selectedFile.size,
        uploaded_at: new Date().toISOString(),
      };

      const existing = localStorage.getItem(`documents_${userId}`);
      const currentDocs = existing ? JSON.parse(existing) : [];
      const updatedDocs = [...currentDocs, newDocument];
      
      localStorage.setItem(`documents_${userId}`, JSON.stringify(updatedDocs));

      toast({
        title: "Success",
        description: "Document uploaded successfully!",
      });

      setSelectedFile(null);
      setDocumentType("");
      fetchDocuments();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload document",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteDocument = async (documentId: string, filePath: string) => {
    try {
      const existing = localStorage.getItem(`documents_${userId}`);
      if (existing) {
        const currentDocs = JSON.parse(existing);
        const filteredDocs = currentDocs.filter((d: Document) => d.id !== documentId);
        localStorage.setItem(`documents_${userId}`, JSON.stringify(filteredDocs));
      }

      toast({
        title: "Success",
        description: "Document deleted successfully!",
      });
      fetchDocuments();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete document",
        variant: "destructive",
      });
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center mb-4">
        <FileText className="w-5 h-5 mr-2" />
        <h3 className="text-lg font-semibold">Documents</h3>
      </div>

      {/* Upload Section */}
      <div className="space-y-4 mb-6 p-4 border border-border/50 rounded-lg bg-muted/10">
        <div>
          <Label htmlFor="document-type">Document Type</Label>
          <Select value={documentType} onValueChange={setDocumentType}>
            <SelectTrigger>
              <SelectValue placeholder="Select document type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="aadhaar">Aadhaar Card</SelectItem>
              <SelectItem value="pan">PAN Card</SelectItem>
              <SelectItem value="passport">Passport</SelectItem>
              <SelectItem value="driving_license">Driving License</SelectItem>
              <SelectItem value="salary_slip">Salary Slip</SelectItem>
              <SelectItem value="bank_statement">Bank Statement</SelectItem>
              <SelectItem value="family_photo">Photo</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="file-upload">Choose File</Label>
          <Input
            id="file-upload"
            type="file"
            onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
          />
        </div>
        <Button 
          onClick={handleFileUpload} 
          disabled={uploading || !selectedFile || !documentType}
          className="w-full"
        >
          {uploading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Upload className="mr-2 h-4 w-4" />
          )}
          {uploading ? "Uploading..." : "Upload Document"}
        </Button>
      </div>

      {/* Documents List */}
      <div className="space-y-3">
        {documents.length === 0 ? (
          <p className="text-muted-foreground text-center py-4">No documents uploaded yet</p>
        ) : (
          documents.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between p-3 border border-border/50 rounded-lg bg-muted/20">
              <div className="flex-1">
                <p className="font-medium">{doc.document_name}</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {doc.document_type.replace('_', ' ')} • {formatFileSize(doc.file_size)}
                </p>
                <p className="text-xs text-muted-foreground">
                  Uploaded: {new Date(doc.uploaded_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.open(doc.file_url, '_blank')}
                >
                  <Download className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteDocument(doc.id, doc.file_url)}
                  className="text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </GlassCard>
  );
};

export default DocumentUpload;