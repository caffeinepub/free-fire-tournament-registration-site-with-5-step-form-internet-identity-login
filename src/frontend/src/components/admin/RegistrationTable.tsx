import { useState } from 'react';
import type { TeamRegistration } from '../../backend';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { Mail, Phone, CreditCard, Users, Image as ImageIcon } from 'lucide-react';

interface RegistrationTableProps {
  registrations: TeamRegistration[];
}

export default function RegistrationTable({ registrations }: RegistrationTableProps) {
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(null);

  if (registrations.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          No registrations yet
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {registrations.map((registration, index) => (
          <Card key={index} className="border-2 hover:border-orange-500/50 transition-colors">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Users className="w-5 h-5 text-orange-500" />
                    {registration.teamName}
                  </CardTitle>
                  <Badge variant="outline" className="mt-2">
                    Team #{index + 1}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <Users className="w-4 h-4 text-orange-500" />
                      Player UIDs
                    </h4>
                    <div className="space-y-1">
                      {registration.playerUIDs.map((uid, i) => (
                        <div key={i} className="text-sm bg-muted px-3 py-2 rounded font-mono">
                          Player {i + 1}: {uid}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-orange-500" />
                      Contact Information
                    </h4>
                    <div className="space-y-2">
                      <div className="text-sm bg-muted px-3 py-2 rounded">
                        <span className="text-muted-foreground">WhatsApp:</span>{' '}
                        <span className="font-medium">{registration.whatsappNumber}</span>
                      </div>
                      <div className="text-sm bg-muted px-3 py-2 rounded break-all">
                        <Mail className="w-3 h-3 inline mr-1 text-muted-foreground" />
                        <span className="font-medium">{registration.gmailId}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-orange-500" />
                      Payment Details
                    </h4>
                    <div className="space-y-2">
                      <div className="text-sm bg-muted px-3 py-2 rounded">
                        <span className="text-muted-foreground">Method:</span>{' '}
                        <Badge variant="secondary">{registration.paymentMethod}</Badge>
                      </div>
                      <button
                        onClick={() => setSelectedScreenshot(registration.paymentScreenshot.getDirectURL())}
                        className="w-full text-sm bg-orange-500/10 hover:bg-orange-500/20 text-orange-600 dark:text-orange-400 px-3 py-2 rounded transition-colors flex items-center justify-center gap-2"
                      >
                        <ImageIcon className="w-4 h-4" />
                        View Payment Screenshot
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedScreenshot} onOpenChange={() => setSelectedScreenshot(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Payment Screenshot</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh]">
            {selectedScreenshot && (
              <img
                src={selectedScreenshot}
                alt="Payment screenshot"
                className="w-full h-auto rounded-lg"
              />
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
