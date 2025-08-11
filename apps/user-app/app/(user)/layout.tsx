import Sidebar from "@repo/ui/sidebar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-1 min-h-0 overflow-hidden">
      <Sidebar />
      <main className="flex flex-col flex-1 min-h-0 overflow-hidden">
        <div className="flex-1 w-full">
          <div className="">{children}</div>
        </div>
      </main>
    </div>
  );
}