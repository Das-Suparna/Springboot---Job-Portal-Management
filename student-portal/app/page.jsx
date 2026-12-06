// app/page.jsx

import Dashboard from "./home/page";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "./api/auth/[...nextauth]/route";
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { ThemeProvider } from 'next-themes';

export default async function Home() {
  const session = await getServerSession(authOptions);

  
  return (
    <ThemeProvider attribute="class">
      <main>
        {/* Uncomment LoginForm or HomePage as needed */}
        {/* <LoginForm /> */}
        {/* <HomePage /> */}
        <Dashboard />
      </main>
    </ThemeProvider>
  );
}


