import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Staff sign-in",
  description: "Staff access for The Baisa.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } }
};

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-4xl font-black">Staff sign-in</h1>
      <p className="mt-5 text-base leading-8 text-[#7f6b5d]">
        Sign in to The Baisa staff portal to manage store operations.
      </p>
      <a
        href="https://thebaisa.co.in/admin/login"
        referrerPolicy="no-referrer"
        className="mt-8 inline-flex bg-[#C65D3A] px-6 py-4 text-sm font-black text-white"
      >
        Open staff sign-in
      </a>
    </section>
  );
}
