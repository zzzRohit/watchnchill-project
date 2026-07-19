'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Video, Crown, Users, Sparkles } from 'lucide-react';
import { useEffect } from 'react';

interface HostControlDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function HostControlDialog({ open, onOpenChange }: HostControlDialogProps) {
  useEffect(() => {
    if (open) {
      // Get current scrollbar width
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      // Temporarily add padding to prevent layout shift
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      // Remove padding when modal closes
      document.body.style.paddingRight = '';
    }

    return () => {
      // Cleanup on unmount
      document.body.style.paddingRight = '';
    };
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="fixed left-[50%] top-[50%] max-h-[85vh] w-[95vw] max-w-md translate-x-[-50%] translate-y-[-50%] gap-0 p-0 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
        <DialogHeader className="px-6 pb-6 pt-6">
          <DialogTitle className="flex items-center gap-3 text-xl font-semibold">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
              <Video className="h-5 w-5 text-slate-600 dark:text-slate-300" />
            </div>
            <span>Video Controls</span>
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 px-6">
          <div className="space-y-3 pb-2">
            <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
                <Users className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                Guest
              </h4>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                  <span>Watch & chat</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                  <span>Request promotion</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-900 dark:text-emerald-50">
                <Crown className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                Host
              </h4>
              <ul className="space-y-2 text-sm text-emerald-800 dark:text-emerald-200">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  <span>Control playback</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  <span>Change video</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  <span>Promote users</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950">
              <div className="flex items-start gap-2">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                <p className="text-sm font-medium text-amber-900 dark:text-amber-50">
                  Ask a host to promote you
                </p>
              </div>
            </div>
          </div>
        </ScrollArea>

        <div className="flex justify-end border-t border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
          <Button onClick={() => onOpenChange(false)} size="sm" className="min-w-20">
            Got it
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
