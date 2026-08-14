import React, { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { signInWithPopup, signInWithRedirect, getRedirectResult, GoogleAuthProvider, signOut } from 'firebase/auth';
import { useAuthState } from 'react-firebase-hooks/auth';
import { doc, setDoc } from 'firebase/firestore';
import { LogIn, LogOut, User, CloudCheck, Loader2 } from 'lucide-react';

export const UserAuth: React.FC = () => {
  const [user, loading] = useAuthState(auth);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    getRedirectResult(auth).then((result) => {
      if (result?.user) {
        setDoc(doc(db, 'users', result.user.uid), {
          uid: result.user.uid,
          displayName: result.user.displayName || 'NavForge Creator',
          email: result.user.email || '',
          photoURL: result.user.photoURL || '',
          updatedAt: new Date().toISOString()
        }, { merge: true }).catch(console.error);
      }
    }).catch(console.error);
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      setIsSigningIn(true);
      setErrorMsg(null);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const loggedUser = result.user;

      if (loggedUser) {
        // Create or update user profile in Firestore
        await setDoc(doc(db, 'users', loggedUser.uid), {
          uid: loggedUser.uid,
          displayName: loggedUser.displayName || 'NavForge Creator',
          email: loggedUser.email || '',
          photoURL: loggedUser.photoURL || '',
          updatedAt: new Date().toISOString()
        }, { merge: true });
      }
      setIsSigningIn(false);
    } catch (err: any) {
      if (err.code === 'auth/popup-blocked') {
        // Do not use console.error here as it triggers AI Studio's error listener
        console.warn('Popup blocked. Attempting redirect fallback...');
        try {
          const provider = new GoogleAuthProvider();
          await signInWithRedirect(auth, provider);
        } catch (redirectErr) {
          console.warn('Redirect fallback failed:', redirectErr);
          setErrorMsg('Popup blocked. Please open the app in a new tab (using the button in the top right) to sign in.');
          setIsSigningIn(false);
          setTimeout(() => setErrorMsg(null), 8000);
        }
      } else {
        console.error('Firebase Auth sign-in failed:', err);
        setErrorMsg('Sign-in failed. Please try again.');
        setIsSigningIn(false);
        setTimeout(() => setErrorMsg(null), 5000);
      }
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Firebase Auth sign-out failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#171226] border border-white/10 text-slate-400 text-xs">
        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2effff]" />
      </div>
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-[#171226] border border-[#a855f7]/40 text-xs">
        {user.photoURL ? (
          <img src={user.photoURL} alt={user.displayName || 'User'} className="w-6 h-6 rounded-full border border-[#2effff]" />
        ) : (
          <User className="w-4 h-4 text-[#2effff]" />
        )}
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-[11px] font-bold text-white truncate max-w-[90px]">{user.displayName || 'Creator'}</span>
          <span className="text-[9px] text-[#2effff] font-mono flex items-center gap-1">
            <CloudCheck className="w-2.5 h-2.5" /> Synced
          </span>
        </div>
        <button
          onClick={handleSignOut}
          title="Sign Out"
          className="p-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-white/5 transition-all cursor-pointer ml-1"
        >
          <LogOut className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={handleGoogleSignIn}
        disabled={isSigningIn}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#171226] border border-white/10 hover:border-[#2effff] text-slate-200 hover:text-white text-xs font-semibold transition-all cursor-pointer min-h-[40px] sm:min-h-[44px]"
      >
        {isSigningIn ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2effff]" />
        ) : (
          <LogIn className="w-3.5 h-3.5 text-[#2effff]" />
        )}
        <span>Sign In</span>
      </button>

      {errorMsg && (
        <div className="absolute right-0 top-full mt-2 w-48 sm:w-56 p-2 rounded-lg bg-rose-500/10 border border-rose-500/40 text-[10px] sm:text-xs text-rose-300 shadow-xl z-50 animate-in fade-in slide-in-from-top-2">
          {errorMsg}
        </div>
      )}
    </div>
  );
};
