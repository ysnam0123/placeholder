export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      {' '}
      <aside>사이드바</aside>
      <main>{children}</main>{' '}
    </div>
  );
}
