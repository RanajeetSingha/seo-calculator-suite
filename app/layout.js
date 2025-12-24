import "bootstrap/dist/css/bootstrap.min.css";

export const metadata = {
  title: "Free Online Calculators for India",
  description:
    "Salary, GST, EMI, CTC to In-hand and Freelance Income Calculators",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar navbar-dark bg-dark px-3">
          <span className="navbar-brand">SEO Calculator Suite</span>
        </nav>
        <main className="container my-4">{children}</main>
      </body>
    </html>
  );
}
