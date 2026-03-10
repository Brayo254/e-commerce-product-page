import React, { useState } from "react";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const images = [
  {
    id: 1,
    src: "/images/image-product-1.jpg",
    thumbnail: "/images/image-product-1-thumbnail.jpg",
    alt: "image 1",
  },
  {
    id: 2,
    src: "/images/image-product-2.jpg",
    thumbnail: "/images/image-product-2-thumbnail.jpg",
    alt: "image 2",
  },
  {
    id: 3,
    src: "/images/image-product-3.jpg",
    thumbnail: "/images/image-product-3-thumbnail.jpg",
    alt: "image 3",
  },
  {
    id: 4,
    src: "/images/image-product-4.jpg",
    thumbnail: "/images/image-product-4-thumbnail.jpg",
    alt: "image 4",
  },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const handlePrev = () => {
    if (selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
    }
  };
  const handleNext = () => {
    if (selectedImage < images.length - 1) {
      setSelectedImage(selectedImage + 1);
    }
  };

  const imageSelected = () => {
    setIsLightboxOpen(true);
  };
  return (
    <>
      <section>
        <div onClick={() => imageSelected()}>
          <Image
            src={images[selectedImage].src}
            width={200}
            height={200}
            alt="main image"
          />
        </div>
        <div>
          {images.map((item, index) => (
            <div key={item.id} onClick={() => setSelectedImage(index)}>
              <Image
                src={item.thumbnail}
                alt={item.alt}
                width={100}
                height={100}
              />
            </div>
          ))}
        </div>
      </section>
      {isLightboxOpen && (
        <div className="w-full h-full fixed inset-0 bg-black/75 z-50 flex justify-center items-center">
          {/* inner wrapper - stacks vertically */}
          <div className="flex flex-col items-center">
            {/* X button - aligned to right */}
            <div className="self-end mb-4">
              <IoClose
                className="text-2xl cursor-pointer text-white"
                onClick={() => setIsLightboxOpen(false)}
              />
            </div>

            {/* arrows + main image - side by side */}
            <div className="flex items-center gap-4">
              <FaArrowLeft
                className="font-bold text-2xl text-white rounded-full"
                onClick={handlePrev}
              />
              <Image
                src={images[selectedImage].src}
                width={500}
                height={500}
                alt="lightbox"
              />
              <FaArrowRight
                className="font-bold text-2xl text-white rounded-full"
                onClick={handleNext}
              />
            </div>

            {/* thumbnails row */}
            <div className="flex gap-4 mt-4">
              {images.map((item, index) => (
                <div key={item.id} onClick={() => setSelectedImage(index)}>
                  <Image
                    src={item.thumbnail}
                    width={100}
                    height={100}
                    alt={item.alt}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
