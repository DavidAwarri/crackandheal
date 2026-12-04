import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import { ArrowLeft, Leaf } from "lucide-react";

const galleryImages = [
  {
    src: "/images/training-1.png",
    alt: "Conversations that build understanding",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/training-2.png",
    alt: "Practical skills for everyday support",
    aspect: "aspect-square",
  },
  {
    src: "/images/training-3.png",
    alt: "Learning we can put into practice",
    aspect: "aspect-[3/4]",
  },
  {
    src: "/images/training-4.png",
    alt: "Stronger support, together",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/training-5.png",
    alt: "Facilitators and participants learning together",
    aspect: "aspect-[3/4]",
  },
  {
    src: "/images/workshop-past-1.png",
    alt: "Adults taking part in a workshop",
    aspect: "aspect-square",
  },
  {
    src: "/images/workshop-past-2.png",
    alt: "Participants sharing perspectives",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/workshop-past-3.png",
    alt: "A moment from a past workshop",
    aspect: "aspect-[3/4]",
  },
  {
    src: "/images/workshop-past-4.png",
    alt: "A group learning together",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/workshop-past-5.png",
    alt: "A shared learning experience",
    aspect: "aspect-square",
  },
];

export default function Gallery() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] font-sans text-stone-800">
      <Header />

      <main>
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-375 px-6 sm:px-8 lg:px-12">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-stone-600">
              Crack &amp; Heal
            </p>
            <h1 className="mb-4 font-serif text-3xl font-bold leading-tight text-primary sm:text-5xl">
              Learning in community
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-stone-700 sm:text-base">
              A look inside CH’s workshops, training sessions, and shared
              learning experiences. These images are temporary and will be
              updated when the latest gallery photos are available.
            </p>
          </div>
        </section>

        <section className="bg-white py-12 lg:py-20">
          <div className="mx-auto max-w-375 px-6 sm:px-8 lg:px-12">
            <div className="mb-8 flex items-center gap-3">
              <Leaf className="h-5 w-5 text-primary" />
              <p className="text-sm font-medium text-stone-700">
                Moments from our learning spaces
              </p>
            </div>
            <div className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3 xl:columns-4">
              {galleryImages.map((image) => (
                <div
                  key={image.src}
                  className="group mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-stone-100 bg-[#F4F5F0] sm:mb-5"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className={`block w-full ${image.aspect} object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
