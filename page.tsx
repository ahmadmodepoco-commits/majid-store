 "use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
export default function Login() {
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false); const router=useRouter();
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");const supabase=createClient();const {error}=await supabase.auth.signInWithPassword({email,password});setBusy(false);if(error){setError("Email atau password tidak sesuai.");return;}router.push("/admin");router.refresh();}
 return <main className="loginPage"><form className="loginCard" onSubmit={submit}><a className="brand" href="/">MAJID <span>STORE.</span></a><div className="eyebrow">OWNER ACCESS</div><h1>Admin login</h1><p>Masuk untuk mengelola produk dan stok toko.</p><label>Email admin<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@email.com"/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/></label>{error&&<div className="error">{error}</div>}<button className="btn primary full" disabled={busy}>{busy?"Memproses...":"Masuk ke dashboard →"}</button><a className="back" href="/">← Kembali ke toko</a></form></main>;
}