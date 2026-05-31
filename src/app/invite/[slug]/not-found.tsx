import Link from "next/link";

export default function InviteNotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ background: "linear-gradient(135deg, #FBF7EE 0%, #F5EDE0 100%)" }}
    >
      <p
        style={{ fontFamily: "var(--font-cinzel)", fontSize: 10, letterSpacing: "0.3em", color: "#B5757A", textTransform: "uppercase", marginBottom: 16 }}
      >
        Invitraa
      </p>
      <h1
        style={{ fontFamily: "var(--font-cormorant)", fontSize: 48, fontWeight: 300, color: "#3A1820", lineHeight: 1.1, marginBottom: 12 }}
      >
        Invitation not found
      </h1>
      <p
        style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, color: "#4A4036", opacity: 0.6, maxWidth: "30ch", lineHeight: 1.7, marginBottom: 32 }}
      >
        This invitation may have been unpublished or the link may be incorrect.
      </p>
      <Link
        href="/"
        style={{
          fontFamily: "var(--font-dm-sans)",
          fontSize: 12,
          fontWeight: 600,
          color: "#FBF7EE",
          background: "#700C34",
          padding: "10px 28px",
          borderRadius: 999,
          textDecoration: "none",
          letterSpacing: "0.05em",
        }}
      >
        Back to Invitraa
      </Link>
    </div>
  );
}
