import Card from './Card';

export default function Home({setCount}) {
  return (
    <div className="p-4 bg-yellow-50 min-h-screen">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-yellow-700">Welcome to Honey Shop</h1>
        <p className="text-gray-700 mt-2">Discover the finest honey products crafted with love.</p>
      </header>
      <section className="bg-yellow-100 p-6 rounded mb-8">
        <h2 className="text-2xl font-semibold text-yellow-800 mb-4">Our Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card setCount={setCount} />
          <Card setCount={setCount} />
          <Card setCount={setCount} />
        </div>
      </section>
      <footer className="text-center text-gray-600 mt-8">
        <p>&copy; 2023 Honey Shop. All rights reserved.</p>
      </footer>
    </div>
  );
}