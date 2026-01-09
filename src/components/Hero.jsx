
function Hero() {
    return(
    <main>
        <div className="flex mx-30">
            
            <div className="">
                <div>
                    <h1 className="font-bold text-7xl">YOUR FEET DESERVES THE BEST PRODUCT</h1>
                </div>
                <div className=" w-100 my-4 font-semibold">
                    <h2 className="">YOUR FEET DESERVES THE BEST AND WE ARE HERE TO HELP YOU WITH OUR SHOES. YOUR FEET DESERVES THE BEST AND WE ARE HERE TO HELP YOU WITH OUR SHOES. </h2>
                </div>
                <div>
                    <div className=" w-60 flex justify-between ">
                        <button className="p-1 bg-red-500 px-2 text-white cursor-pointer">Shop Now</button>
                        <button className="p-1  px-2 border cursor-pointer">Category</button>
                    </div>
                    <div className="flex mt-1 flex-col ">
                        <p>Also Available On</p>
                        <div className="flex  mt-1 ">
                            <img src="/amazon.webp" alt="link" className="mr-2 w-10 h-6"></img>
                            <img src="/flipkart1.webp" alt="link" className=" w-8"></img>
                        </div>
                       
                    </div>
                </div>
            </div>
            <div className="" >
                <img src="/shoo.webp" className="w-200 h-auto"></img>
            </div>
        </div>
    </main>)
}

export default Hero