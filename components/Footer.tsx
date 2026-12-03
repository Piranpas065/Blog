export default  async function Footer() {
   "use cache";
  const year = new Date().getFullYear();
  return (
    <footer className="border-t">
      <p className="mx-auto max-w-4xl p-4 text-sm text-gray-500">
        © {year} My Blog. All rights reserved.
      </p>
    </footer>
  );
}