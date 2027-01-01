'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The browser blocked the copy. The address is still visible next to the button.
    }
  }

  const Icon = copied ? Check : Copy;
  return (
    <Button type="button" variant="outline" onClick={copy} className="rounded-full bg-background/60">
      <Icon aria-hidden="true" />
      <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
    </Button>
  );
}
