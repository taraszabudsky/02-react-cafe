import css from "./CafeInfo.module.css";
import VoteOptions from "../VoteOptions/VoteOptions";
import VoteStats from "../VoteStats/VoteStats";
import Notification from "../Notification/Notification";
import type { Votes, VoteType } from "../../types/votes";

interface CafeInfoProps {
  votes: Votes;
  onVote: (type: VoteType) => void;
  onReset: () => void;
  totalVotes: number;
  positiveRate: number;
  canReset: boolean;
}

export default function CafeInfo({
  votes,
  onVote,
  onReset,
  totalVotes,
  positiveRate,
  canReset,
}: CafeInfoProps) {
  return (
    <div className={css.container}>
      <h1 className={css.title}>Sip Happens Café</h1>

      <p className={css.description}>
        Please rate our service by selecting one of the options below.
      </p>

      <VoteOptions
        onVote={onVote}
        onReset={onReset}
        canReset={canReset}
      />

      {totalVotes > 0 ? (
        <VoteStats
          votes={votes}
          totalVotes={totalVotes}
          positiveRate={positiveRate}
        />
      ) : (
        <Notification />
      )}
    </div>
  );
}