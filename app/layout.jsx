import "./globals.css";

export const metadata = {
  title: "Sreehari A L · AI & Backend Systems Engineer",
  description:
    "AI & Backend Systems Engineer building production Python, FastAPI, and PostgreSQL services, LLM gateways, hybrid RAG, and LangGraph agents on AWS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
