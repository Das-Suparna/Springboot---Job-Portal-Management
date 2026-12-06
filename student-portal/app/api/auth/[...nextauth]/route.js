import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const BASE_URL = "http://localhost:8080/api";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        userType: { label: "User Type", type: "text" },
      },

      async authorize(credentials) {
        try {
          const res = await fetch(`${BASE_URL}/auth/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(credentials),
          });

          if (!res.ok) {
            return null;
          }

          // backend returns JWT string OR JSON
          const token = await res.text(); // if plain JWT
          // const data = await res.json(); // if JSON

          if (!token) return null;

          // IMPORTANT:
          // NextAuth requires a "user object"
          return {
            id: credentials.email,
            email: credentials.email,
            userType: credentials.userType,
            accessToken: token,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.userType = user.userType;
      }
      return token;
    },

    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.userType = token.userType;
      return session;
    },
  },

  pages: {
    signIn: "/",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
