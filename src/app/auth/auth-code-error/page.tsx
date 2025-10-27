import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Auth Error",
};

export default function AuthCodeErrorPage() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white/70 backdrop-blur-sm border border-orange-100 rounded-lg p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Authentication Error</h1>
        <p className="text-gray-700 mb-4">
          We couldn't complete the sign-in flow.
        </p>
        <div className="text-sm text-gray-600 text-left space-y-2">
          <p>
            Common causes:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Supabase project is paused or not reachable.</li>
            <li>OAuth provider settings are misconfigured.</li>
            <li>Redirect URL mismatch between GitHub and Supabase.</li>
          </ul>
          <p className="mt-3">
            If you see "Project paused" during login, please resume the project in the Supabase Dashboard and try again.
          </p>
        </div>
      </div>
    </main>
  );
}