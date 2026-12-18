const paths = {
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5",
  close: "M6 6l12 12M18 6 6 18",
  arrow: "M6 18 18 6M7 6h11v11",
  moon: "M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  map: "M12 11.5s-4-3.3-4-6a4 4 0 1 1 8 0c0 2.7-4 6-4 6ZM12 5.5m-1.3 0a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M5.5 20.25V8a1.75 1.75 0 0 0-3.5 0v12.25A1.75 1.75 0 0 0 3.75 22H22V8.5h-7.2M5.5 8.5h3.7M2 20.25a1.75 1.75 0 0 1 3.5 0M5.5 11.8h2.2l1.2 1.8-1.7 1.6-1.7-.9M15 13.3l3.6 1.7.7 2.7-2.5 1.7-3-.8-1.4-2.3 1.8-1.3.8-1.7Z",
  table: "M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 9h18M3 15h18M9 9v12",
  window: "M3 4h18v16H3zM3 9h18M6 6.5h.1m3 0h.1",
  calculator: "M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 6h8M8 10h.1M12 10h.1M16 10h.1M8 14h.1M12 14h.1M16 14v4M8 18h.1M12 18h.1",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
};

export default function Icon({ name, size = 18, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  );
}
