import Image from 'next/image'

export default function Page() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-24">

      {/* Home Section */}
      <section id="home" className="min-h-screen flex flex-col md:flex-row items-center gap-8">
        <Image
          src="/kolaxo.jfif"
          alt="Perfume Display"
          width={500}
          height={300}
          className="rounded shadow"
        />
        <div>
          <h2 className="text-4xl font-bold mb-4 text-pink-700">Embrace Your Essence</h2>
          <p className="text-lg text-gray-700">Discover signature scents crafted to enhance your elegance and personality. Perfumes that speak your soul.</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col md:flex-row-reverse items-center gap-8">
        <Image
          src="/gold.jfif"
          alt="About Perfume"
          width={500}
          height={300}
          className="rounded shadow"
        />
        <div>
          <h2 className="text-3xl font-bold mb-4 text-pink-700">About Us</h2>
          <p className="text-lg text-gray-700">At Perfume Haven, we curate luxurious and lasting fragrances sourced from the finest natural ingredients. Passion meets perfection.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex flex-col md:flex-row items-center gap-8">
        <Image
          src="/forests.jfif"
          alt="Contact Us"
          width={500}
          height={300}
          className="rounded shadow"
        />
        <div>
          <h2 className="text-3xl font-bold mb-4 text-pink-700">Contact</h2>
          <p className="text-lg text-gray-700 mb-2">Email: <a href="mailto:info@perfumehaven.com" className="text-blue-600 underline">info@perfumehaven.com</a></p>
          <p className="text-lg text-gray-700">Phone: +1 (800) 123-4567</p>
        </div>
      </section>

    </div>
  )
}
