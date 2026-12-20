import "./NotFoundPage.css";

function NotFoundPage() {
  return (
    <section className="not-found">
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">העמוד לא נמצא</h1>
      <p className="not-found__text">אולי הכתובת שגויה, ואולי העמוד הוסר.</p>
      <a className="btn btn--active" href="/">
        לקטלוג
      </a>
    </section>
  );
}

export default NotFoundPage;
