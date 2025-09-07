import { Search, ShoppingCart, User, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="tiles-yellow text-white text-center py-2 px-4 text-sm font-medium">
        FREE UK DELIVERY ON ALL ORDERS OVER £499 - CLICK HERE FOR DETAILS
        <button className="absolute right-4 top-2 text-white hover:text-gray-200">×</button>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex items-center">
              <Image
                src="https://ext.same-assets.com/4091010284/22208400.jpg"
                alt="Tiles Direct"
                width={200}
                height={60}
                className="h-12 w-auto"
              />
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="w-full px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <button className="absolute right-0 top-0 h-full px-4 tiles-dark text-white rounded-r-md hover:bg-gray-800">
                  <Search className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Account & Cart */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-sm tiles-gray">
                <span>My Account</span>
                <span>/</span>
                <span>Inc. VAT</span>
                <ChevronDown className="h-4 w-4" />
                <span>/</span>
                <span>GBP (£)</span>
                <ChevronDown className="h-4 w-4" />
              </div>
              <div className="flex items-center space-x-4">
                <button className="p-2 hover:bg-gray-100 rounded">
                  <User className="h-5 w-5" />
                </button>
                <button className="flex items-center p-2 hover:bg-gray-100 rounded">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="ml-1 text-sm">0</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="tiles-dark text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center space-x-8 text-sm font-medium">
              <div className="relative group">
                <button className="flex items-center py-4 hover:text-yellow-400">
                  ALL TILES <ChevronDown className="ml-1 h-4 w-4" />
                </button>
              </div>
              <a href="#" className="py-4 hover:text-yellow-400">WALL</a>
              <a href="#" className="py-4 hover:text-yellow-400">FLOOR</a>
              <a href="#" className="py-4 hover:text-yellow-400">OUTDOOR</a>
              <a href="#" className="py-4 hover:text-yellow-400">WALL PANELS</a>
              <a href="#" className="py-4 hover:text-yellow-400">LUXURY VINYL</a>
              <a href="#" className="py-4 hover:text-yellow-400">LAMINATE FLOORING</a>
              <a href="#" className="py-4 hover:text-yellow-400">SPC</a>
              <a href="#" className="py-4 hover:text-yellow-400">MOSAICS</a>
              <a href="#" className="py-4 hover:text-yellow-400">ACCESSORIES</a>
              <a href="#" className="py-4 hover:text-yellow-400 bg-red-600 px-3 rounded">SALE</a>
            </div>
          </div>
        </nav>

        {/* Sub Navigation */}
        <div className="bg-gray-100 py-3">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-center space-x-8 text-sm">
              <div className="flex items-center">
                <span className="tiles-yellow text-yellow-600 font-semibold">FREE DELIVERY</span>
                <span className="ml-2">ON ALL ORDERS OVER £499</span>
              </div>
              <div className="flex items-center">
                <span className="tiles-yellow text-yellow-600 font-semibold">PRICE MATCH</span>
                <span className="ml-2">WE'LL BEAT ANY PRICE</span>
              </div>
              <div className="flex items-center">
                <span className="tiles-yellow text-yellow-600 font-semibold">SMALL CUT TILE SAMPLES</span>
                <span className="ml-2">- FROM £0.99</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-50">
          <Image
            src="https://ext.same-assets.com/4091010284/3857799744.jpeg"
            alt="Mosaica Collection"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white">
          <div>
            <h1 className="text-6xl font-bold mb-4" style={{color: '#d2691e'}}>
              MOSAICA
            </h1>
            <p className="text-2xl mb-8" style={{color: '#d2691e'}}>
              45cm x 45cm Wall and Floor Tiles
            </p>
            <button className="tiles-yellow text-black px-8 py-4 text-xl font-bold rounded hover:bg-yellow-600 transition-colors">
              SHOP NOW
            </button>
            <div className="flex justify-center mt-8 space-x-4">
              <Image
                src="https://ext.same-assets.com/4091010284/3734712583.jpeg"
                alt="Mosaic tile 1"
                width={120}
                height={120}
                className="rounded border-2 border-white"
              />
              <Image
                src="https://ext.same-assets.com/4091010284/1301576829.gif"
                alt="Mosaic tile 2"
                width={120}
                height={120}
                className="rounded border-2 border-white"
              />
              <Image
                src="https://ext.same-assets.com/4091010284/1301576829.gif"
                alt="Mosaic tile 3"
                width={120}
                height={120}
                className="rounded border-2 border-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Onyx Effect */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <Image
                src="https://ext.same-assets.com/4091010284/1539510222.jpeg"
                alt="Onyx Effect"
                width={300}
                height={200}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">ONYX EFFECT</h3>
              </div>
            </div>

            {/* Terrazzo Effect */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <Image
                src="https://ext.same-assets.com/4091010284/710252841.jpeg"
                alt="Terrazzo Effect"
                width={300}
                height={200}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">TERRAZZO EFFECT</h3>
              </div>
            </div>

            {/* Unmissable Offers */}
            <div className="bg-black rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow text-white">
              <div className="p-8 text-center h-48 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-2">UNMISSABLE</h3>
                <h4 className="text-3xl font-bold text-green-400 mb-4">OFFERS</h4>
                <p className="text-sm mb-4">LOW PRICES<br />ON ESSENTIAL STYLES</p>
                <button className="bg-green-400 text-black px-4 py-2 rounded font-bold hover:bg-green-500 transition-colors">
                  SHOP NOW
                </button>
              </div>
            </div>

            {/* Brick & Metro */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <Image
                src="https://ext.same-assets.com/4091010284/4147047522.jpeg"
                alt="Brick & Metro"
                width={300}
                height={200}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">BRICK & METRO</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">FEATURED PRODUCTS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <Image
                src="https://ext.same-assets.com/4091010284/3734712583.jpeg"
                alt="Ledgestone Oyster Yellow"
                width={300}
                height={300}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Ledgestone Oyster Yellow 10cm x 36cm Wall Tile</h3>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-red-600 font-bold text-lg">£1.39</span>
                    <span className="text-gray-500 line-through ml-2">RRP £2.45</span>
                  </div>
                  <span className="text-green-600 text-sm">Save £1.06</span>
                </div>
                <div className="flex space-x-2">
                  <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">Buy</button>
                  <button className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition-colors">View</button>
                  <button className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition-colors">Sample</button>
                </div>
              </div>
            </div>

            {/* Product 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <Image
                src="https://ext.same-assets.com/4091010284/1301576829.gif"
                alt="Slim-Hex Crystal White"
                width={300}
                height={300}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Slim-Hex Crystal White Matt (7.5cm x 3.8cm) 28.8cm x 29cm Mosaic Tile</h3>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-red-600 font-bold text-lg">£9.99</span>
                    <span className="text-gray-500 line-through ml-2">RRP £14.99</span>
                  </div>
                  <span className="text-green-600 text-sm">Save £5.00</span>
                </div>
                <div className="flex space-x-2">
                  <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">Buy</button>
                  <button className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition-colors">View</button>
                  <button className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition-colors">Sample</button>
                </div>
              </div>
            </div>

            {/* Product 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <Image
                src="https://ext.same-assets.com/4091010284/1301576829.gif"
                alt="Astral Star Pattern"
                width={300}
                height={300}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Astral Star Pattern 45cm x 45cm Wall & Floor Tile</h3>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-red-600 font-bold text-lg">£19.95</span>
                    <span className="text-gray-500 text-sm">per m²</span>
                    <span className="text-gray-500 line-through ml-2">RRP £49.95</span>
                  </div>
                  <span className="text-green-600 text-sm">Save £30.00</span>
                </div>
                <div className="flex space-x-2">
                  <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">Buy</button>
                  <button className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition-colors">View</button>
                  <button className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition-colors">Sample</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">FEATURED COLLECTION</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Outdoor Tiles */}
            <div className="text-center">
              <Image
                src="https://ext.same-assets.com/4091010284/1446670668.jpeg"
                alt="Outdoor Tiles"
                width={400}
                height={300}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-4">OUTDOOR TILES</h3>
              <button className="tiles-yellow text-black px-6 py-3 rounded font-bold hover:bg-yellow-600 transition-colors">
                SHOP NOW →
              </button>
            </div>

            {/* Patterned Tiles */}
            <div className="text-center">
              <Image
                src="https://ext.same-assets.com/4091010284/2748346532.jpeg"
                alt="Patterned Tiles"
                width={400}
                height={300}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-4">PATTERNED TILES</h3>
              <button className="tiles-yellow text-black px-6 py-3 rounded font-bold hover:bg-yellow-600 transition-colors">
                SHOP NOW →
              </button>
            </div>

            {/* Wood Effect Tiles */}
            <div className="text-center">
              <Image
                src="https://ext.same-assets.com/4091010284/4091756081.jpeg"
                alt="Wood Effect Tiles"
                width={400}
                height={300}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-4">WOOD EFFECT TILES</h3>
              <button className="tiles-yellow text-black px-6 py-3 rounded font-bold hover:bg-yellow-600 transition-colors">
                SHOP NOW →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* As Seen In */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">AS SEEN IN</h2>
          <div className="flex justify-center items-center space-x-12 opacity-60">
            <Image src="https://ext.same-assets.com/4091010284/4105862717.jpeg" alt="Real Homes" width={120} height={60} className="h-12 w-auto" />
            <Image src="https://ext.same-assets.com/4091010284/1049541033.jpeg" alt="TSJ" width={120} height={60} className="h-12 w-auto" />
            <Image src="https://ext.same-assets.com/4091010284/1484455858.jpeg" alt="Good Homes" width={120} height={60} className="h-12 w-auto" />
            <Image src="https://ext.same-assets.com/4091010284/4253157962.png" alt="Homebuilding" width={120} height={60} className="h-12 w-auto" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="tiles-dark text-white">
        {/* Newsletter */}
        <div className="py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-center">
              <div className="tiles-yellow text-black p-3 rounded-l-md">
                <span className="font-bold">📧</span>
              </div>
              <div className="bg-gray-700 px-6 py-3">
                <span className="font-semibold">JOIN THE TILES-DIRECT NEWSLETTER FOR NEWS, OFFERS COMPETITIONS & DISCOUNTS</span>
              </div>
            </div>
            <div className="flex justify-center mt-4">
              <input
                type="email"
                placeholder="Enter Email Address"
                className="px-4 py-3 w-96 text-black rounded-l-md focus:outline-none"
              />
              <button className="tiles-yellow text-black px-6 py-3 rounded-r-md font-bold hover:bg-yellow-600 transition-colors">
                ✓
              </button>
            </div>
            <p className="text-center text-sm mt-4 text-gray-400">
              To see how we process your data view our Privacy Policy
            </p>
          </div>
        </div>

        {/* Footer Links */}
        <div className="border-t border-gray-600 py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Help */}
              <div>
                <h3 className="font-bold text-lg mb-4">HELP</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
                  <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white">Site Map</a></li>
                  <li><a href="#" className="hover:text-white">Blog</a></li>
                </ul>
              </div>

              {/* Your Order */}
              <div>
                <h3 className="font-bold text-lg mb-4">YOUR ORDER</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Delivery Information</a></li>
                  <li><a href="#" className="hover:text-white">Returns Information</a></li>
                  <li><a href="#" className="hover:text-white">Payment & Security</a></li>
                  <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
                </ul>
              </div>

              {/* Information */}
              <div>
                <h3 className="font-bold text-lg mb-4">INFORMATION</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Easy Guide</a></li>
                  <li><a href="#" className="hover:text-white">Anti Slip Rating Explained</a></li>
                  <li><a href="#" className="hover:text-white">PEI Rating Explained</a></li>
                  <li><a href="#" className="hover:text-white">Testimonials</a></li>
                  <li><a href="#" className="hover:text-white">Contact Us</a></li>
                  <li><a href="#" className="hover:text-white">FAQ's</a></li>
                </ul>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-bold text-lg mb-4">QUICK LINKS</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Wall Tiles</a></li>
                  <li><a href="#" className="hover:text-white">Floor Tiles</a></li>
                  <li><a href="#" className="hover:text-white">Kitchen Tiles</a></li>
                  <li><a href="#" className="hover:text-white">Bathroom Tiles</a></li>
                  <li><a href="#" className="hover:text-white">Granite Tiles</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-600 py-6">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center">
              <p className="text-gray-400 text-sm">
                © 2025 Tiles Direct trading as Tile Enterprise Ltd. All Rights Reserved.
              </p>
              <div className="flex space-x-4">
                <Image src="https://ext.same-assets.com/4091010284/911463176.png" alt="Payment methods" width={300} height={40} className="h-8 w-auto" />
              </div>
            </div>
            <p className="text-gray-400 text-xs mt-2">
              Tiles Direct trading as Tile Enterprise Ltd Registered office Howley Park Road, East Morley, Leeds, LS27 0SW, Registered in GB<br />
              Company Registration Number 07747041 VAT no. 233067725
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
