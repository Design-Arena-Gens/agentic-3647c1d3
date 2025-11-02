import BookingsTable from '@/components/BookingsTable';

export default function Page() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Bookings</h1>
      <BookingsTable />
    </div>
  );
}
