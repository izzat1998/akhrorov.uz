"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

/* ─── Types ──────────────────────────────────────────────── */

type Move = "cooperate" | "defect";

interface Round {
  playerMove: Move;
  computerMove: Move;
  playerPayoff: number;
  computerPayoff: number;
}

/* ─── Constants ──────────────────────────────────────────── */

const PAYOFFS: Record<string, [number, number]> = {
  cooperate_cooperate: [3, 3],
  cooperate_defect: [0, 5],
  defect_cooperate: [5, 0],
  defect_defect: [1, 1],
};

const TOTAL_ROUNDS = 7;

/* ─── Tit-for-Tat Strategy ──────────────────────────────── */
/* Cooperate on the first move, then mirror the opponent's   */
/* previous move. Winner of Axelrod's 1984 tournament.       */

function titForTat(history: Round[]): Move {
  if (history.length === 0) return "cooperate";
  return history[history.length - 1].playerMove;
}

/* ─── Payoff Matrix Cell ─────────────────────────────────── */

function MatrixCell({
  pp,
  cp,
  isHighlighted,
}: {
  pp: number;
  cp: number;
  isHighlighted: boolean;
}) {
  return (
    <td
      className={`border border-navy/10 text-center py-3 px-3 sm:px-5 font-mono text-sm transition-all duration-500 ${
        isHighlighted ? "bg-gold/15 border-gold/40" : ""
      }`}
    >
      <span className={pp >= 3 ? "text-success" : pp === 0 ? "text-danger" : "text-navy/70"}>
        {pp}
      </span>
      <span className="text-navy/15 mx-1">,</span>
      <span className={cp >= 3 ? "text-success" : cp === 0 ? "text-danger" : "text-navy/70"}>
        {cp}
      </span>
    </td>
  );
}

/* ─── Main Component ─────────────────────────────────────── */

export default function NotFound() {
  const [phase, setPhase] = useState<"intro" | "playing" | "reveal">("intro");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [isResolving, setIsResolving] = useState(false);
  const [activeCell, setActiveCell] = useState<string | null>(null);

  const playerTotal = rounds.reduce((s, r) => s + r.playerPayoff, 0);
  const computerTotal = rounds.reduce((s, r) => s + r.computerPayoff, 0);
  const roundNum = rounds.length;

  const play = useCallback(
    (playerMove: Move) => {
      if (isResolving || roundNum >= TOTAL_ROUNDS) return;
      setIsResolving(true);

      const computerMove = titForTat(rounds);
      const [pp, cp] = PAYOFFS[`${playerMove}_${computerMove}`];
      const result: Round = {
        playerMove,
        computerMove,
        playerPayoff: pp,
        computerPayoff: cp,
      };

      // Brief suspense → highlight cell → record round
      setTimeout(() => {
        setActiveCell(`${playerMove}_${computerMove}`);
      }, 400);

      setTimeout(() => {
        setRounds((prev) => [...prev, result]);
        setActiveCell(null);
        setIsResolving(false);

        if (roundNum + 1 >= TOTAL_ROUNDS) {
          setTimeout(() => setPhase("reveal"), 1000);
        }
      }, 1200);
    },
    [rounds, isResolving, roundNum]
  );

  const reset = () => {
    setRounds([]);
    setActiveCell(null);
    setIsResolving(false);
    setPhase("playing");
  };

  const maxCoopScore = TOTAL_ROUNDS * 3;
  const maxDefectScore = TOTAL_ROUNDS * 1;
  const socialWelfare = playerTotal + computerTotal;
  const coopDividend = Math.round(
    ((TOTAL_ROUNDS * 6) / (TOTAL_ROUNDS * 2)) * 100
  );

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center py-12 px-4">
      {/* ─── Ghost 404 + Header ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 relative"
      >
        <span className="text-[8rem] sm:text-[11rem] font-heading font-bold text-navy/[0.03] leading-none select-none absolute left-1/2 -translate-x-1/2 -top-6 sm:-top-10 pointer-events-none">
          404
        </span>
        <div className="relative pt-12 sm:pt-16">
          <span className="label-editorial">Game Theory</span>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy mt-2">
            {phase === "intro"
              ? "Page Not Found"
              : phase === "playing"
                ? "Prisoner\u2019s Dilemma"
                : "Strategy Revealed"}
          </h2>
          <div className="rule-accent mx-auto mt-3" />
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {/* ═══════════════════════════════════════════════════ */}
        {/* INTRO                                              */}
        {/* ═══════════════════════════════════════════════════ */}
        {phase === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="text-center max-w-lg"
          >
            <p className="text-sm sm:text-base text-darktext/70 leading-relaxed mb-8">
              The page you&apos;re looking for doesn&apos;t exist.
              <br className="hidden sm:block" />
              But while you&apos;re here &mdash; care for a game of strategy?
            </p>
            <button
              onClick={() => setPhase("playing")}
              className="px-8 py-3 bg-navy text-white font-body font-medium text-sm tracking-wide hover:bg-gold transition-all duration-300"
            >
              Begin the Game
            </button>
            <div className="mt-6">
              <Link
                href="/"
                className="text-xs font-mono text-muted hover:text-gold transition-colors duration-300"
              >
                or return to portfolio &rarr;
              </Link>
            </div>
          </motion.div>
        )}

        {/* ═══════════════════════════════════════════════════ */}
        {/* PLAYING                                            */}
        {/* ═══════════════════════════════════════════════════ */}
        {phase === "playing" && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-2xl"
          >
            {/* Round counter */}
            <p className="text-center text-xs font-mono text-muted tracking-wider mb-6">
              ROUND {Math.min(roundNum + 1, TOTAL_ROUNDS)} OF {TOTAL_ROUNDS}
            </p>

            {/* ── Payoff Matrix ── */}
            <div className="mb-8 overflow-x-auto">
              <table className="mx-auto border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="w-8" />
                    <th className="w-20" />
                    <th
                      colSpan={2}
                      className="text-[0.65rem] font-mono text-navy/40 text-center pb-2 tracking-[0.15em]"
                    >
                      OPPONENT
                    </th>
                  </tr>
                  <tr>
                    <th />
                    <th />
                    <th className="w-24 sm:w-28 text-center text-xs font-body font-semibold text-success/80 pb-2">
                      Cooperate
                    </th>
                    <th className="w-24 sm:w-28 text-center text-xs font-body font-semibold text-danger/80 pb-2">
                      Defect
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td
                      rowSpan={2}
                      className="text-[0.65rem] font-mono text-navy/40 pr-1.5 tracking-[0.15em]"
                      style={{
                        writingMode: "vertical-rl",
                        textOrientation: "mixed",
                        transform: "rotate(180deg)",
                      }}
                    >
                      YOU
                    </td>
                    <td className="text-xs font-body font-semibold text-success/80 pr-2 text-right">
                      Cooperate
                    </td>
                    <MatrixCell
                      pp={3}
                      cp={3}
                      isHighlighted={activeCell === "cooperate_cooperate"}
                    />
                    <MatrixCell
                      pp={0}
                      cp={5}
                      isHighlighted={activeCell === "cooperate_defect"}
                    />
                  </tr>
                  <tr>
                    <td className="text-xs font-body font-semibold text-danger/80 pr-2 text-right">
                      Defect
                    </td>
                    <MatrixCell
                      pp={5}
                      cp={0}
                      isHighlighted={activeCell === "defect_cooperate"}
                    />
                    <MatrixCell
                      pp={1}
                      cp={1}
                      isHighlighted={activeCell === "defect_defect"}
                    />
                  </tr>
                </tbody>
              </table>
              <p className="text-center text-[0.6rem] font-mono text-muted/60 mt-2">
                Payoffs shown as (You, Opponent) &mdash; higher is better
              </p>
            </div>

            {/* ── Action Buttons ── */}
            {roundNum < TOTAL_ROUNDS && (
              <div className="flex justify-center gap-4 mb-8">
                <button
                  onClick={() => play("cooperate")}
                  disabled={isResolving}
                  className="group relative px-7 py-3 border-2 border-success text-success font-body font-semibold text-sm tracking-wide hover:bg-success hover:text-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Cooperate
                </button>
                <button
                  onClick={() => play("defect")}
                  disabled={isResolving}
                  className="group relative px-7 py-3 border-2 border-danger text-danger font-body font-semibold text-sm tracking-wide hover:bg-danger hover:text-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Defect
                </button>
              </div>
            )}

            {/* Computer thinking indicator */}
            <AnimatePresence>
              {isResolving && !activeCell && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-xs font-mono text-muted mb-4"
                >
                  Opponent is deciding&hellip;
                </motion.p>
              )}
            </AnimatePresence>

            {/* ── Scores ── */}
            <div className="flex justify-center gap-10 mb-6">
              <div className="text-center">
                <span className="text-[0.65rem] font-mono text-muted tracking-[0.15em] block mb-1">
                  YOU
                </span>
                <motion.span
                  key={playerTotal}
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  className="text-2xl font-heading font-bold text-navy inline-block"
                >
                  {playerTotal}
                </motion.span>
              </div>
              <div className="w-px h-10 bg-navy/10 self-center" />
              <div className="text-center">
                <span className="text-[0.65rem] font-mono text-muted tracking-[0.15em] block mb-1">
                  OPPONENT
                </span>
                <motion.span
                  key={computerTotal}
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  className="text-2xl font-heading font-bold text-navy inline-block"
                >
                  {computerTotal}
                </motion.span>
              </div>
            </div>

            {/* ── Round History ── */}
            {rounds.length > 0 && (
              <div className="border-t border-navy/[0.06] pt-4 mt-4">
                <h4 className="text-[0.65rem] font-mono text-muted tracking-[0.15em] mb-3 text-center">
                  MOVE HISTORY
                </h4>
                <div className="space-y-1">
                  {rounds.map((r, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center justify-between px-3 sm:px-4 py-2 bg-navy/[0.015]"
                    >
                      <span className="text-[0.7rem] font-mono text-muted w-14">
                        R{i + 1}
                      </span>
                      <div className="flex items-center gap-4 sm:gap-6 text-xs font-body">
                        <span
                          className={
                            r.playerMove === "cooperate"
                              ? "text-success font-medium"
                              : "text-danger font-medium"
                          }
                        >
                          You: {r.playerMove === "cooperate" ? "C" : "D"}
                        </span>
                        <span
                          className={
                            r.computerMove === "cooperate"
                              ? "text-success font-medium"
                              : "text-danger font-medium"
                          }
                        >
                          Opp: {r.computerMove === "cooperate" ? "C" : "D"}
                        </span>
                      </div>
                      <span className="text-[0.7rem] font-mono text-navy/50 w-14 text-right">
                        ({r.playerPayoff}, {r.computerPayoff})
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* ═══════════════════════════════════════════════════ */}
        {/* REVEAL                                             */}
        {/* ═══════════════════════════════════════════════════ */}
        {phase === "reveal" && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-xl"
          >
            {/* Final Score */}
            <div className="flex justify-center gap-12 mb-10">
              <div className="text-center">
                <span className="text-[0.65rem] font-mono text-muted tracking-[0.15em] block mb-1">
                  YOUR SCORE
                </span>
                <span className="text-4xl font-heading font-bold text-navy">
                  {playerTotal}
                </span>
              </div>
              <div className="w-px bg-navy/10 self-stretch" />
              <div className="text-center">
                <span className="text-[0.65rem] font-mono text-muted tracking-[0.15em] block mb-1">
                  OPPONENT
                </span>
                <span className="text-4xl font-heading font-bold text-navy">
                  {computerTotal}
                </span>
              </div>
            </div>

            {/* Strategy Card */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-10"
            >
              <div className="border-l-2 border-gold pl-5 py-1 mb-6">
                <span className="text-[0.65rem] font-mono tracking-[0.15em] uppercase text-gold mb-2 block">
                  Strategy Deployed
                </span>
                <h3 className="text-xl font-heading font-bold text-navy">
                  Tit-for-Tat
                </h3>
                <p className="text-sm font-mono text-navy/50 mt-1">
                  Cooperate first. Then mirror your opponent&apos;s last move.
                </p>
              </div>

              <div className="space-y-4 text-sm text-darktext/70 leading-relaxed">
                <p>
                  This strategy &mdash; proposed by mathematician{" "}
                  <strong className="text-navy">Anatol Rapoport</strong> &mdash;
                  won Robert Axelrod&apos;s landmark 1984 tournament on the
                  evolution of cooperation. Among 63 competing strategies
                  submitted by game theorists worldwide, the simplest one
                  prevailed:{" "}
                  <em className="text-navy/80">
                    be kind first, then reciprocate.
                  </em>
                </p>
                <p>
                  {playerTotal > computerTotal ? (
                    <>
                      You scored{" "}
                      <strong className="text-gold">{playerTotal}</strong> to the
                      computer&apos;s{" "}
                      <strong className="text-navy">{computerTotal}</strong>
                      &nbsp;&mdash; you found a way to exploit cooperation. But
                      notice: had both players cooperated every round, each would
                      have earned{" "}
                      <strong className="text-navy">{maxCoopScore}</strong>.
                      Your combined social welfare was{" "}
                      <strong className="text-navy">{socialWelfare}</strong> out
                      of a possible{" "}
                      <strong className="text-navy">{TOTAL_ROUNDS * 6}</strong>.
                    </>
                  ) : playerTotal === computerTotal ? (
                    <>
                      Both players scored{" "}
                      <strong className="text-gold">{playerTotal}</strong>
                      &nbsp;&mdash;{" "}
                      {playerTotal === maxCoopScore ? (
                        <>
                          a perfect cooperative equilibrium. You discovered
                          that mutual trust maximizes outcomes for everyone.
                        </>
                      ) : (
                        <>
                          a symmetric outcome. The cooperative maximum was{" "}
                          <strong className="text-navy">{maxCoopScore}</strong>{" "}
                          each.
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      The opponent scored{" "}
                      <strong className="text-gold">{computerTotal}</strong> to
                      your{" "}
                      <strong className="text-navy">{playerTotal}</strong>. The
                      maximum achievable by both players was{" "}
                      <strong className="text-navy">{maxCoopScore}</strong> each
                      &mdash; attainable only through sustained mutual
                      cooperation.
                    </>
                  )}
                </p>
              </div>
            </motion.div>

            {/* The World Bank Connection */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <blockquote className="pull-quote my-8">
                &ldquo;Development is a repeated game. The World Bank&apos;s
                model works precisely because sustained cooperation between
                institutions and nations creates outcomes that no single actor
                could achieve alone.&rdquo;
              </blockquote>

              <div className="rule-thin my-8" />

              {/* Optimal Outcome Analysis */}
              <div className="bg-navy/[0.02] p-5 mb-8">
                <h4 className="text-[0.65rem] font-mono text-gold tracking-[0.15em] mb-4 uppercase">
                  Optimal Outcome Analysis
                </h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <span className="text-2xl font-heading font-bold text-success">
                      {maxCoopScore}
                    </span>
                    <span className="block text-[0.6rem] font-mono text-muted mt-1 tracking-wider">
                      MUTUAL COOP
                    </span>
                  </div>
                  <div>
                    <span className="text-2xl font-heading font-bold text-danger">
                      {maxDefectScore}
                    </span>
                    <span className="block text-[0.6rem] font-mono text-muted mt-1 tracking-wider">
                      MUTUAL DEFECT
                    </span>
                  </div>
                  <div>
                    <span className="text-2xl font-heading font-bold text-gold">
                      {playerTotal}
                    </span>
                    <span className="block text-[0.6rem] font-mono text-muted mt-1 tracking-wider">
                      YOUR RESULT
                    </span>
                  </div>
                </div>
                <p className="text-[0.7rem] text-muted text-center mt-4 font-body leading-relaxed">
                  Social welfare is maximized through cooperation &mdash;
                  a&nbsp;{coopDividend}% improvement over mutual defection.
                  This is the core logic behind multilateral development
                  institutions.
                </p>
              </div>

              {/* Citation */}
              <p className="text-[0.65rem] font-mono text-muted/50 text-center mb-8 italic">
                Axelrod, R. (1984).{" "}
                <span className="not-italic">
                  The Evolution of Cooperation
                </span>
                . Basic Books.
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <button
                  onClick={reset}
                  className="px-6 py-3 border border-navy/10 text-navy font-body font-medium text-sm tracking-wide hover:border-gold hover:text-gold transition-all duration-300"
                >
                  Play Again
                </button>
                <Link
                  href="/"
                  className="px-6 py-3 bg-navy text-white text-center font-body font-medium text-sm tracking-wide hover:bg-gold transition-all duration-300"
                >
                  Back to Portfolio
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
