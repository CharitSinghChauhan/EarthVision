import React from "react";
import { Input } from "./ui/input";
import { Leaf } from "lucide-react";
import { Button } from "./ui/button";

const Chat = () => {
  const sampleQuestion = [
    {
      title: "Analyze new building development near Infosys Pune",
      description:
        "➡ What happened to the farmland nearby?\n➡ How much green cover did we lose?",
    },
    {
      title: "Monitor deforestation in Amazon Rainforest, Brazil",
      description:
        "➡ How much forest area was cleared in the last year?\n➡ What is the rate of loss compared to previous years?",
    },
    {
      title: "Check water levels in Lake Mead, Nevada",
      description:
        "➡ Has the lake shrunk over the last 6 months?\n➡ How does rainfall in the region affect water levels?",
    },
    {
      title: "Track urban expansion in Bengaluru, India",
      description:
        "➡ Which areas have seen maximum construction?\n➡ How has vegetation cover changed over the past 5 years?",
    },
  ];

  return (
    <div className="w-full h-screen p-2 sm:p-4 bg-background text-foreground">
      <div className="flex items-center justify-end mb-2">
        <span className="text-xs sm:text-sm font-medium px-2 sm:px-3 py-1 rounded bg-sidebar-primary text-sidebar-primary-foreground shadow-xs">
          logIn
        </span>
      </div>
      <div className="flex flex-col items-center justify-center h-full">
        {/* Input bar */}
        <div className="w-full max-w-3xl h-14 sm:h-16 relative mb-8">
          <Input
            className="w-full h-full rounded-lg border border-input bg-card text-card-foreground shadow-sm px-4 text-base"
            placeholder="Ask a question..."
          />
          <Button className="absolute top-1/2 right-3 -translate-y-1/2 bg-primary text-primary-foreground shadow-md rounded-md px-3 py-2">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </Button>
        </div>

        {/* Row of pill buttons */}
        <div className="flex flex-wrap justify-center gap-4 w-full max-w-4xl">
          {sampleQuestion.map(({ title }, index) => (
            <div
              key={index}
              className="px-6 py-2 border border-sidebar-border rounded-full bg-card text-card-foreground 
                   transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground cursor-pointer"
            >
              <h2 className="text-center font-medium text-sm sm:text-base">
                {title}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Chat;
