import { useEffect, useState } from "react"

import "./style.css"

import { FaArrowRight } from "react-icons/fa6"
import { GiMagicBroom } from "react-icons/gi"
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io"
import { IoChatbox } from "react-icons/io5"

import aestheticBuildings from "./assets/aesthetic-buildings.png"
import ChatBar from "./components/ChatBar"
import TextBox from "./components/TextBox"

interface Message {
  text: string
  isSender: boolean
}

function IndexPopup() {
  const [webpageURL, setWebpageURL] = useState<string>("")
  const [chatSummaryText, setChatSummaryText] = useState("Loading Summary...")
  const [isSummaryVisible, setIsSummaryVisible] = useState(true)

  const [resetInputTrigger, setResetInputTrigger] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState("")
  const [history, setHistory] = useState<Message[]>([])

  // Fetching the current tab URL
  useEffect(() => {
    // Using chrome.tabs requires this to be run in a Chrome extension environment
    if (chrome.tabs) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.url) {
          setWebpageURL(tabs[0].url)
          scrapeAndSummarizeText(tabs[0].url)
        }
      })
    }
  }, [])

  const handleURLChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setWebpageURL(event.target.value)
  }

  const handleQuestionChange = (newQuestion: string) => {
    setCurrentQuestion(newQuestion)
  }

  const scrapeAndSummarizeText = (url: string) => {
    // URL encode the url for the scraping request
    const encodedPageURL = encodeURIComponent(url)

    // Make the scraping request
    fetch(`http://127.0.0.1:8000/scrape/text/?url=${encodedPageURL}`, {
      method: "POST",
      headers: {
        Accept: "application/json"
      }
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }
        return response.json()
      })
      .then((data) => {
        // Assuming the scraped text is directly in `data` or adjust according to the actual response structure
        const scrapedText = data.response.join("\n")
        const encodedText = encodeURIComponent(scrapedText)

        // Make the summarization request
        return fetch(
          `http://127.0.0.1:8000/summarize/text/?text=${encodedText}`,
          {
            method: "POST",
            headers: {
              Accept: "application/json"
            }
          }
        )
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }
        return response.json()
      })
      .then((summaryData) => {
        // Update your state or UI component with the summary text
        // Assuming `summaryText` is the state variable holding the summary and `setSummaryText` is the method to update it
        setChatSummaryText(summaryData.response)
        setHistory((prevHistory) => [
          ...prevHistory,
          { text: "How may I help you?", isSender: false }
        ])
      })
      .catch((error) => {
        console.error("Error processing the text:", error)
        // Handle error, maybe update state to show error to the user
        setChatSummaryText("Error loading summary.")
      })
  }

  const sendRequest = (question = currentQuestion) => {
    // Only send request if question is not empty
    if (!question) return

    // Make the request to fetch the response
    fetch("http://127.0.0.1:8000/webchat/query/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        url: webpageURL,
        question: question
      })
    })
      .then((response) => response.json())
      .then((data) => {
        // Update the history with the new question and response
        setHistory((prevHistory) => [
          ...prevHistory,
          { text: question, isSender: true },
          { text: data.response.result, isSender: false }
        ])
        setCurrentQuestion("") // Clear the current question after sending request
        setResetInputTrigger((prev) => !prev)
      })
      .catch((error) => console.error("Error fetching response:", error))
  }

  useEffect(() => {
    return () => {
      setHistory([])
      setCurrentQuestion("")
    }
  }, [webpageURL])

  return (
    <div className="h-[600px] w-[400px]">
      <div className="flex h-full w-full flex-col items-center justify-between overflow-x-hidden bg-gradient-to-t from-[#CEEBF1] to-[#FFFFFF] to-70%">
        {/* WPI and Tagline */}
        <div className="flex w-full select-none items-center justify-around gap-x-4 p-4">
          <div className="cursor-pointer">
            <h2 className="text-4xl font-bold text-[#0A5463]">WPI</h2>
          </div>
          <h2 className="text-sm font-medium lg:text-lg">
            Revolutionize Your Browsing Experience
          </h2>
        </div>

        {/* WebPage Link and Chat Button */}
        <div className="flex w-full gap-x-2 p-4 ">
          {" "}
          {/* WebPage Link Input Field */}
          <input
            type="text"
            className="w-full border-2 border-[#000000] bg-transparent p-2"
            placeholder="WebPage Link"
            value={webpageURL}
            onChange={handleURLChange}
          />
          {/* Summarize and Chat Button */}
          <div
            title="Summarize and Chat"
            onClick={() => {
              scrapeAndSummarizeText(webpageURL)
            }}
            className="flex w-fit cursor-pointer items-center justify-center rounded-lg bg-[#0A5463] px-3 py-1">
            <IoChatbox className="text-xl text-white" />{" "}
          </div>
        </div>

        {/* Summary Section */}
        <div className="items-around mb-4 flex w-5/6 flex-col justify-center gap-y-2 rounded-lg bg-[#DCDDDE] px-2 py-1">
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => setIsSummaryVisible(!isSummaryVisible)}>
            <h2 className="mb-2 font-semibold">Summary</h2>
            {isSummaryVisible ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </div>
          <p className={`text-justify ${isSummaryVisible ? "" : "hidden"}`}>
            {chatSummaryText}
          </p>
        </div>

        {/* Chat Section */}
        <h2 className="mb-2 font-semibold">Chat</h2>
        <div className={`flex flex-col gap-y-4 rounded-lg p-2`}>
          {/* Displaying history of questions and responses */}
          {history.map((message, index) => (
            <TextBox
              key={index}
              text={message.text}
              isSender={message.isSender}
            />
          ))}
        </div>

        <div>
          <div className="py-100 m-3 flex w-full gap-x-2">
            <ChatBar
              resetTrigger={resetInputTrigger}
              onTextChange={handleQuestionChange}
              sendRequest={() => sendRequest()}
            />
            <div
              onClick={() => {
                setCurrentQuestion("")
                sendRequest()
              }}
              title="Send Request"
              className="flex w-fit cursor-pointer items-center justify-center rounded-lg bg-[#0A5463] px-3 py-1">
              <FaArrowRight className="text-white" />
            </div>
            <div
              title="Clear Context"
              className="flex w-fit cursor-pointer items-center justify-center rounded-lg border-2 border-[#0A5463] bg-[#CEEBF1] p-2">
              <GiMagicBroom className="h-[24px] w-[24px] text-[#0A5463]" />
            </div>
          </div>
        </div>

        {/* Aesthetic Image */}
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
