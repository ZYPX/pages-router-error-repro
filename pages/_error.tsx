import type { NextPageContext } from "next";

type ErrorProps = {
  statusCode?: number;
};

function ErrorPage({ statusCode }: ErrorProps) {
  return (
    <p>
      {statusCode !== undefined
        ? `An error ${statusCode} occurred on server`
        : "An error occurred on client"}
    </p>
  );
}

ErrorPage.getInitialProps = ({ res, err }: NextPageContext) => {
  const statusCode =
    res?.statusCode ?? err?.statusCode ?? (res || err ? 500 : 404);

  return { statusCode };
};

export default ErrorPage;
