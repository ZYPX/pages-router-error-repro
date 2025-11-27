import type { GetServerSideProps } from "next";

class IntentionalServerError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = "IntentionalServerError";
    this.statusCode = statusCode;
  }
}

export default function ErrorDemo() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1>Custom Error Page Demo</h1>
      <p>This route intentionally crashes when rendered in production.</p>
      <p style={{ color: "#52525b", maxWidth: 420 }}>
        Run <code>npm run build && npm start</code> and visit{" "}
        <code>/error-demo</code> to see the custom <code>_error</code> page.
      </p>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  if (res) {
    res.statusCode = 500;
  }

  throw new IntentionalServerError(
    "Intentional error triggered via getServerSideProps.",
  );
};
