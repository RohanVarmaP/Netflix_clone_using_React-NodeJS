import React, { useState } from "react";
import background_banner from "../assets/background_banner.jpg";
import { toast } from "react-hot-toast";
import { getAIRecommendation } from "../lib/AIModel";
import RecommendedMovies from "../components/RecommendedMovies";

type steptype = {
  name: string;
  label: string;
  options: string[];
};

type InitialState = Record<string, string>;

const steps: steptype[] = [
  {
    name: "genre",
    label: "What's your favorite genre?",
    options: [
      "Action",
      "Comedy",
      "Drama",
      "Horror",
      "Romance",
      "Sci-Fi",
      "Animation",
    ],
  },
  {
    name: "mood",
    label: "What's your current mood?",
    options: [
      "Excited",
      "Relaxed",
      "Thoughtful",
      "Scared",
      "Inspired",
      "Romantic",
    ],
  },
  {
    name: "decade",
    label: "Preferred decade?",
    options: ["2020s", "2010s", "2000s", "1990s", "Older"],
  },
  {
    name: "language",
    label: "Preferred language?",
    options: ["English", "Korean", "Spanish", "French", "Other"],
  },
  {
    name: "length",
    label: "Preferred movie length?",
    options: ["Short (<90 min)", "Standard (90-120 min)", "Long (>120 min)"],
  },
];

const initialState: InitialState = steps.reduce<InitialState>((acc, step) => {
  acc[step.name] = "";
  return acc;
}, {});

const AIRecommendations = () => {
  const [inputs, setInputs] = useState<InitialState>(initialState);
  const [step, setStep] = useState<number>(0);
  const [recommendation, setRecommendation] = useState([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  //handle functions
  const handleOption = (value: string) => {
    setInputs({ ...inputs, [steps[step].name]: value });
  };

  const handleNext = () => {
    if (!inputs[steps[step].name]) {
      toast.error("Please select a option!!");
      return;
    }
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      console.log(inputs);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      toast.error("You are at the first Page.");
    }
  };

  //function for generating ai recommendation
  const generateRecommendations = async () => {
    if (!inputs) {
      toast("please Enter your inputs.");
    }
    setIsGenerating(true);
    const userPrompt = `Given the following user inputs:

            - Decade: ${inputs.decade}
            - Genre: ${inputs.genre}
            - Language: ${inputs.language}
            - Length: ${inputs.length}
            - Mood: ${inputs.mood}

            Recommend 10 ${inputs.mood.toLowerCase()} ${
              inputs.language
            }-language ${inputs.genre.toLowerCase()} movies released in the ${
              inputs.decade
            } with a runtime between ${
              inputs.length
            }. Return the list as plain JSON array of movie titles only, No extra text, no explanations, no code blocks, no markdown, just the JSON array.
                example:
            [
            "Movie Title 1",
            "Movie Title 2",
            "Movie Title 3",
            "Movie Title 4",
            "Movie Title 5",
            "Movie Title 6",
            "Movie Title 7",
            "Movie Title 8",
            "Movie Title 9",
            "Movie Title 10"
            ]`;
    const result = await getAIRecommendation(userPrompt);
    setIsGenerating(false);
    if (result) {
      const cleanedResult = result
        .replace(/```json\n/i, "")
        .replace(/\n```/i, "");
      try {
        const recommendationList = JSON.parse(cleanedResult);
        setRecommendation(recommendationList);
        console.log(recommendationList);
      } catch (error) {
        console.log("Error: ", error);
      }
    } else {
      toast.error("Failed to generate a Movie");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#181818] via-[#232323] to-[#181818] relative overflow-hidden">
      {!(recommendation && recommendation.length > 0) && (
        <img
          src={background_banner}
          className="absolute inset-0 w-full h-full object-cover opacity-20 blur-[2px]"
        />
      )}

      {recommendation && recommendation.length > 0 ? (
        <div className="w-full max-w-7xl mx-auto mt-2">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">
            AI Recommended Movies
          </h2>
          <RecommendedMovies movieTitleList={recommendation} />
        </div>
      ) : (
        <div className="relative w-full max-w-md mx-auto rounded-2xl bg-[#181818]/90 shadow-2xl border border-[#333] px-8 py-10 mt-4 flex flex-col items-center min-h-130">
          {/* for loadinf Screen */}
          {isGenerating && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm">
              <div className="flex flex-col items-center gap-4">
                {/* Loading Spinner */}
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-gray-600 border-t-red-500"></div>

                <p className="text-lg font-semibold text-white">
                  Generating your movie recommendations...
                </p>

                <p className="text-sm text-gray-400">
                  Finding movies you'll love!
                </p>
              </div>
            </div>
          )}

          <h2 className="text-3xl font-extrabold mb-8 text-center text-white tracking-tight drop-shadow-lg">
            AI Recommendations
          </h2>

          {/* percentage denoting bar */}
          <div className="w-full flex items-center mb-8">
            <div className="flex-1 h-2 bg-[#232323] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#e50914] transition-all duration-300"
                style={{ width: `${((step + 1) / steps.length) * 100}%` }}
              ></div>
            </div>
            <span className="ml-4 text-white text-sm font-semibold">{`${step + 1}/${steps.length}`}</span>
          </div>

          {/* Main Section for Questions and options */}
          <div className="w-full flex flex-col flex-1">
            <div className="mb-6 flex-1">
              <h3 className="text-lg text-white font-semibold text-center">
                {steps[step].label}
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {steps[step].options.map((opt: string) => (
                  <button
                    key={opt}
                    onClick={() => {
                      handleOption(opt);
                    }}
                    className={`w-full py-3 rounded-xl border-2 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#e50914] active:scale-95 duration-150 font-semibold text-base flex items-center justify-center gap-2 shadow-lg ${
                      inputs[steps[step].name] == opt
                        ? "bg-[#e50914] border-[#e50914] text-white"
                        : "bg-[#232323] border-[#333] hover:bg-[#e50914]/80 hover:border-[#e50914]/60 text-white"
                    } `}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-between mt-6">
              <button
                type="button"
                onClick={handleBack}
                className="px-6 py-2 rounded-lg font-semibold transition border-2 border-[#444] text-white bg-[#18181818] hover:bg-[#232323]"
              >
                Back
              </button>

              <button
                type="button"
                disabled={isGenerating}
                onClick={
                  step >= steps.length - 1
                    ? generateRecommendations
                    : handleNext
                }
                className="ml-2 px-6 py-2 rounded-lg font-semibold transition border-2 border-[#e50914] text-white bg-[#e50914] hover:bg-[#b0060f]"
              >
                {step >= steps.length - 1 ? "Search" : "Next"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIRecommendations;
