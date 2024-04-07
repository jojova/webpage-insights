import { useState } from "react"

import "./style.css"

import { IoChatbox } from "react-icons/io5"

import aestheticBuildings from "./assets/aesthetic-buildings.png"

function IndexPopup() {
  const [webpageURL, setWebpageURL] = useState<string>("")

  const handleURLChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setWebpageURL(event.target.value)
  }

  return (
    <div className="w-[400px] h-[600px]">
      <div className="w-full flex flex-col items-center justify-between h-full overflow-hidden bg-gradient-to-t from-[#CEEBF1] to-[#FFFFFF] to-70%">
        <div className="flex p-4 w-full items-center justify-around gap-x-4 select-none">
          <div className="cursor-pointer">
            <h2 className="text-4xl font-bold text-[#0A5463]">WPI</h2>
          </div>
          <h2 className="text-sm font-medium lg:text-lg">
            Revolutionize Your Browsing Experience
          </h2>
        </div>
        <div className="p-4 flex w-full gap-x-2 ">
          {" "}
          {/* WebPage Link Input Field */}
          <input
            type="text"
            className="w-full border-2 border-[#000000] bg-transparent p-2"
            placeholder="WebPage Link"
            value={webpageURL}
            onChange={handleURLChange}
          />
          <div
            title="Summarize and Chat"
            className="flex w-fit cursor-pointer items-center justify-center rounded-lg bg-[#0A5463] px-3 py-1">
            <IoChatbox className="text-xl text-white" />{" "}
          </div>
        </div>
        <img
          src={aestheticBuildings}
          alt="Aesthetic Buildings Image"
          className="pointer-events-none"
        />
      </div>
    </div>
  )
}

export default IndexPopup
