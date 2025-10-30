import Image from 'next/image'
import image1 from "../../public/three_images/image1.png"
import image2 from "../../public/three_images/image2.png"
import image3 from "../../public/three_images/image3.png"

export default function Three_images() {
    return (
        <div className="w-full  py-8">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Big image on left - takes 2 columns */}
                    <div className="md:col-span-2">
                        <Image 
                            src={image1} 
                            alt="Main product" 
                            className="w-full h-full min-h-[300px] object-cover rounded-lg shadow-md"
                        />
                    </div>

                    {/* Two small images on right - take 1 column */}
                    <div className="grid grid-rows-2 gap-4">
                        <div>
                            <Image 
                                src={image2} 
                                alt="Product detail 1" 
                                className="w-full h-full min-h-[140px] object-cover rounded-lg shadow-md"
                            />
                        </div>
                        <div>
                            <Image 
                                src={image3} 
                                alt="Product detail 2" 
                                className="w-full h-full min-h-[140px] object-cover rounded-lg shadow-md"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}