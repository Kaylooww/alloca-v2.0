"use client";
import { useEffect, useState } from 'react';
import { CloudCheck, CloudOff, RefreshCw, TriangleAlert, LoaderCircle, Download } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog';
import { status, sync, exportOffline, discardPending } from '@/lib/offline/client';
import { readRecord } from '@/lib/offline/storage';
import { toast } from 'sonner';

export function SyncStatus() {
  const [state, setState] = useState({ ...status }), [conflict, setConflict] = useState('');
  useEffect(() => {
    const update = () => { setState({ ...status, online: navigator.onLine && status.online }); void readRecord().then(r => setConflict(r?.conflict || '')); };
    update();
    const events = ['alloca-status', 'offline', 'online', 'alloca-data'];
    events.forEach(e => window.addEventListener(e, update));
    return () => events.forEach(e => window.removeEventListener(e, update));
  }, []);
  const label = state.syncing ? 'Syncing…' : state.pending ? (state.online ? 'Syncing ' + state.pending + (state.pending === 1 ? ' change…' : ' changes…') : state.pending + (state.pending === 1 ? ' change' : ' changes') + ' saved on this device') : !state.online ? 'Offline · saved on this device' : state.ready ? 'All changes synced' : 'Preparing offline access…';
  const problem = conflict || state.message;
  // One visual tone per state: alert (needs review) > busy > offline/pending > done.
  const tone = problem || state.needsLogin ? 'alert' : state.syncing || (state.pending && state.online) ? 'busy' : !state.online || state.pending ? 'offline' : state.ready ? 'ok' : 'busy';
  const short = tone === 'alert' ? 'Review sync' : tone === 'busy' ? (state.ready || state.pending ? 'Syncing' : 'Preparing') : tone === 'offline' ? (state.pending ? state.pending + ' pending' : 'Offline') : 'Synced';
  const Icon = tone === 'alert' ? TriangleAlert : tone === 'busy' ? LoaderCircle : tone === 'offline' ? CloudOff : CloudCheck;
  return <>
    <span className="sr-only" role="status">{label}</span>
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="sync-pill" data-tone={tone} aria-label={label + (tone === 'alert' ? '. Review sync' : '') + '. Open sync details'} title={label}>
          <Icon size={16} aria-hidden="true" className={tone === 'busy' ? 'spin' : undefined} /><span>{short}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="sync-dialog">
        <DialogTitle>Your budget, online or offline</DialogTitle>
        <DialogDescription>Changes save on this device first and sync automatically whenever you’re online. You don’t need to press anything. Keep this app’s storage to retain unsynced changes.</DialogDescription>
        <p className="sync-state" data-tone={tone}><Icon size={18} aria-hidden="true" className={tone === 'busy' ? 'spin' : undefined} />{label}</p>
        {problem && <p role="status" className="form-error">{problem}</p>}
        <div className="sync-actions">
          {state.needsLogin && <a className="btn" href="/login">Sign in again to sync</a>}
          <button className="btn btn-outline" onClick={() => void sync()} disabled={state.syncing}><RefreshCw size={17} aria-hidden="true" /> Retry now</button>
          <button className="text-link" onClick={() => void exportOffline().catch(e => toast.error(e.message))}><Download size={16} aria-hidden="true" /> Download offline backup</button>
          {state.pending > 0 && <AlertDialog>
            <AlertDialogTrigger asChild><button className="text-link danger-link">Discard pending changes…</button></AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Discard all unsynced changes?</AlertDialogTitle>
                <AlertDialogDescription>This removes every pending change on this device and restores the last server copy. Download a backup first if you need to re-enter anything. Synced records are not deleted.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep changes</AlertDialogCancel>
                <AlertDialogAction onClick={() => void discardPending().catch(e => toast.error(e.message))}>Discard pending changes</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>}
        </div>
      </DialogContent>
    </Dialog>
  </>;
}
