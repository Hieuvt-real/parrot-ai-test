import { useEffect, useState } from "react";
import "./App.css";
import FormSubmit from "./component/FormSubmit";
import Scoreboard from "./component/Scoreboard";
import { generateUniqueId, sortRank } from "./utils";
import toast from "react-hot-toast";

type MessageRule = {
  check: (score: number) => boolean;
  message: string;
};

const messageRules: MessageRule[] = [
  {
    check: (s) => s > 90,
    message: "Tuyệt vời!",
  },
  {
    check: (s) => s >= 70 && s <= 90,
    message: "Chúc mừng!",
  },
  {
    check: (s) => s < 70,
    message: "Cần cố gắng hơn",
  },
];

function App() {
  const [scoreRanking, setScoreRanking] = useState<Score[]>(() => {
    const stored = localStorage.getItem("scoreRanking");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("scoreRanking", JSON.stringify(scoreRanking));
  }, [scoreRanking]);

  const notificationScore = (score: number) => {
    const rule = messageRules.find((r) => r.check(score));
    return rule;
  };

  const handleSubmitForm = (data: ScoreFormData) => {
    const newScoreRanking = [...scoreRanking];

    if (!data) return;
    const message = notificationScore(Number(data?.score))?.message;
    newScoreRanking.push({ ...data, id: generateUniqueId() } as Score);
    // sort
    const scoreRankSorted = sortRank(newScoreRanking);
    toast.success(message ?? "");
    setScoreRanking(scoreRankSorted);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="flex items-center justify-center gap-x-5">
        <div className="flex-1 p-2">
          <FormSubmit onSubmit={handleSubmitForm} />
        </div>
        <div className="flex-1 p-2">
          <Scoreboard data={scoreRanking} />
        </div>
      </div>
    </div>
  );
}

export default App;
