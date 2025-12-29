export default async function MenuPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div>
      <h1 className="text-xl">Page for Menu Item with ID: {id}</h1>
    </div>
  );
}
