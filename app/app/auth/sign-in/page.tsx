"use client";

import { useActionState } from "react";
import Link from "next/link";
import { requestSignInLink, type SignInState } from "../actions";

const initialState: SignInState = { message: "", success: false };

export default function SignInPage() {
  const [state, formAction, pending] = useActionState(requestSignInLink, initialState);
  return (
    <main className="shell auth-shell">
      <header className="topbar"><Link className="wordmark" href="/">CICAN<span> GROWTH</span></Link><span className="status">PRIVATE ACCESS</span></header>
      <section className="auth-panel">
        <p className="eyebrow">YOUR CREATOR WORKSPACE</p>
        <h1>Sign in.</h1>
        <p className="intro">Enter the email address associated with your invited account. We will send you a secure, one-time sign-in link.</p>
        <form action={formAction} className="auth-form">
          <label htmlFor="email">EMAIL ADDRESS</label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" />
          <button type="submit" disabled={pending}>{pending ? "SENDING…" : "EMAIL ME A SIGN-IN LINK"}</button>
        </form>
        {state.message ? <p className={state.success ? "auth-message success" : "auth-message"} role="status">{state.message}</p> : null}
        <p className="auth-footnote">New accounts are invitation-only during the foundation phase. No password is stored by CICAN GROWTH.</p>
      </section>
    </main>
  );
}
