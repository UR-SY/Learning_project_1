import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "m@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Dummy logic for testing
        const users = [
          { id: "1", name: "Admin AIcademy", email: "admin@aicademy.com", password: "password", role: "admin" },
          { id: "2", name: "John Doe", email: "student@aicademy.com", password: "password", role: "student" },
          { id: "3", name: "Guest User", email: "guest@aicademy.com", password: "password", role: "student" }
        ];

        const user = users.find(u => u.email === credentials?.email && u.password === credentials?.password);

        if (user) {
          return { id: user.id, name: user.name, email: user.email, role: user.role };
        }
        return null;
      }
    })
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "fallback_secret_for_development_only_12345",
});

export { handler as GET, handler as POST };

