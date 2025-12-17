import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, Copy, Mail, Check, Loader2, Clock, Calendar } from 'lucide-react';
import api from '@/api';
import { toast } from 'sonner';

const ShareModal = ({ isOpen, onClose, file }) => {
  const [activeTab, setActiveTab] = useState("link");
  const [linkExpiresAt, setLinkExpiresAt] = useState(""); 
  const [generatedLink, setGeneratedLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);
  const [emailExpiresAt, setEmailExpiresAt] = useState(""); 
  const [emailLoading, setEmailLoading] = useState(false);

  const generateLink = async () => {
    setLoading(true);
    try {
   
      const payload = linkExpiresAt ? { expiresAt: linkExpiresAt } : { expiresInHours: 24 };
      
     
      const res = await api.files.createLink(file._id, payload);
      
      if (res.data && res.data.token) {
        const { token, expiresAt } = res.data;
        const link = `${window.location.origin}/shared/${token}`;
        setGeneratedLink(link);
        
        if (expiresAt) {
          setLinkExpiresAt(new Date(expiresAt).toISOString().slice(0, 16));
        }
        
        toast.success("Link generated successfully!");
      } else {
        toast.error("Failed to generate link");
      }
    } catch (error) {
      console.error("Link generation error", error);
      toast.error(error.response?.data?.error || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEmailShare = async (e) => {
    if (e) e.preventDefault();
    if (!email) {
      toast.error("Please enter an email address");
      return;
    }
    
    setEmailLoading(true);
    try {
      const payload = { email };
      
      if (emailExpiresAt) {
        payload.expiresAt = emailExpiresAt;
      }
      
      
      const res = await api.files.share(file._id, payload);
      
      toast.success(`File shared with ${email}`);
      setEmail("");
      setEmailExpiresAt("");
      
    } catch (error) {
      console.error("Email share error", error);
      toast.error(error.response?.data?.error || "Failed to share with user");
    } finally {
      setEmailLoading(false);
    }
  };

  
  const getExpiryText = () => {
    if (!linkExpiresAt) {
      return "24 Hours (Default)";
    }
    
    const expiryDate = new Date(linkExpiresAt);
    const now = new Date();
    const diffMs = expiryDate - now;
    
    if (diffMs < 0) {
      return "Expired";
    }
    
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffDays > 0) {
      return `${diffDays} Day${diffDays > 1 ? 's' : ''}`;
    } else if (diffHours > 0) {
      return `${diffHours} Hour${diffHours > 1 ? 's' : ''}`;
    } else {
      const diffMinutes = Math.floor(diffMs / (1000 * 60));
      return `${diffMinutes} Minute${diffMinutes > 1 ? 's' : ''}`;
    }
  };

 
  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 5);
    return now.toISOString().slice(0, 16);
  };

 
  const getDefaultDateTime = () => {
    const now = new Date();
    now.setHours(now.getHours() + 24); 
    return now.toISOString().slice(0, 16);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose} className="bg-white">
      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle>Share "{file.originalName}"</DialogTitle>
          <DialogDescription>
            Share this file with others via link or email.
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="link" value={activeTab} onValueChange={setActiveTab} className="w-full ">
          <TabsList className="grid w-full grid-cols-2 bg-gray-100 ">
            <TabsTrigger value="link" >
                <Link className="w-4 h-4 mr-2" />
                Share Link
            </TabsTrigger>
            <TabsTrigger value="email"  >
                <Mail className="w-4 h-4 mr-2" />
                Email
            </TabsTrigger>
          </TabsList>

          <TabsContent value="link" className="space-y-4 py-4">
          
             <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="w-3 h-3" />
                  Link Expiration (Optional)
                </Label>
                <Input
                  type="datetime-local"
                  value={linkExpiresAt}
                  onChange={(e) => setLinkExpiresAt(e.target.value)}
                  min={getMinDateTime()}
                  disabled={!!generatedLink}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Leave blank for default 24-hour expiration</span>
                  <button 
                    type="button" 
                    onClick={() => setLinkExpiresAt(getDefaultDateTime())}
                    className="text-primary hover:underline"
                  >
                    Set to 24 hours
                  </button>
                </div>
             </div>

       
             {!generatedLink ? (
                 <Button onClick={generateLink} disabled={loading} className="w-full bg-gray-900 text-white hover:text-black hover:border hover:border-black">
                    {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Link className="w-4 h-4 mr-2" />}
                    Generate Link
                 </Button>
             ) : (
                 <div className="space-y-2">
                    <Label className="text-sm font-medium">Shareable Link</Label>
                    <div className="flex gap-2">
                        <Input value={generatedLink} readOnly className="bg-gray-50 font-mono text-xs" />
                        <Button size="icon" variant="outline" onClick={copyToClipboard}>
                            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                        </Button>
                    </div>
                    <div className="text-xs text-gray-500">
                      <div className="flex items-center gap-1 mb-1">
                        <Clock className="w-3 h-3" />
                        <span>Expires: {getExpiryText()}</span>
                      </div>
                      {linkExpiresAt && (
                        <div className="text-gray-400">
                          ({new Date(linkExpiresAt).toLocaleString()})
                        </div>
                      )}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setGeneratedLink("");
                        setLinkExpiresAt("");
                      }} 
                      className="w-full text-xs text-red-500 hover:text-red-600 hover:bg-red-50"
                    >
                        Revoke / Generate New
                    </Button>
                 </div>
             )}
          </TabsContent>

          <TabsContent value="email" className="space-y-4 py-4">
             <form onSubmit={handleEmailShare} className="space-y-4">
               <div className="space-y-2">
                  <Label>Recipient Email</Label>
                  <Input 
                      type="email" 
                      placeholder="friend@example.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                  />
               </div>
               
            
               <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Calendar className="w-3 h-3" />
                    Expiration Time (Optional)
                  </Label>
                  <Input
                    type="datetime-local"
                    value={emailExpiresAt}
                    onChange={(e) => setEmailExpiresAt(e.target.value)}
                    min={getMinDateTime()}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Leave blank for permanent access</span>
                    <button 
                      type="button" 
                      onClick={() => setEmailExpiresAt(getDefaultDateTime())}
                      className="text-primary hover:underline"
                    >
                      Set to 24 hours
                    </button>
                  </div>
               </div>
               
               <Button 
                 type="submit" 
                 disabled={emailLoading || !email} 
                 className="w-full bg-gray-900 text-white hover:text-black hover:border hover:border-black"
               >
                  {emailLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <Mail className="w-4 h-4 mr-2" />
                  )}
                  Share with User
               </Button>
             </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default ShareModal;