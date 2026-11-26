export default function Forbidden({ reason }: { reason: string }) {
  return (
    <div className="card forbidden">
      <h1>🚫 403 Forbidden</h1>
      <p>{reason}</p>
      <p className="small">The server checked, and said no.</p>
    </div>
  );
}
