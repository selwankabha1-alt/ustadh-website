export default function Loading() {
  return (
    <div role="status" className="grid min-h-screen place-items-center bg-ink text-white">
      <div className="w-48 text-center">
        <div className="spectrum h-2 animate-pulse rounded-full" />
        <p className="mt-4">جارٍ تحميل الصفحة</p>
      </div>
    </div>
  );
}
