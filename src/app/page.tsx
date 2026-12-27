
"use client";

import { useState } from "react";

type Habit = {
  id: number;
  name: string;
  xp: number;
  done: boolean;
};

export default function Home() {
  const [habits, setHabits] = useState<Habit[]>([
    { id: 1, name: "Read for 20 minutes", xp: 20, done: false },
    { id: 2, name: "Exercise", xp: 30, done: false },
  ]);

  const [taskName, setTaskName] = useState("");
  const [taskXP, setTaskXP] = useState("20");

  const totalXP = habits.reduce(
    (total, habit) => total + (habit.done ? habit.xp : 0),
    0
  );

  const level = Math.floor(totalXP / 100) + 1;
  const progress = totalXP % 100;

  function addTask() {
    if (!taskName.trim()) return;

    setHabits((current) => [
      ...current,
      {
        id: Date.now(),
        name: taskName.trim(),
        xp: Number(taskXP),
        done: false,
      },
    ]);

    setTaskName("");
    setTaskXP("20");
  }

  function toggleTask(id: number) {
    setHabits((current) =>
      current.map((habit) =>
        habit.id === id ? { ...habit, done: !habit.done } : habit
      )
    );
  }

  function deleteTask(id: number) {
    setHabits((current) => current.filter((habit) => habit.id !== id));
  }

  return (
    <main className="min-h-screen bg-slate-950 bg-cover bg-center bg-fixed bg-no-repeat px-6 py-10 text-white" style={{ backgroundImage: "linear-gradient(rgba(5, 2, 20, 0.55), rgba(5, 2, 20, 0.75)), url('/level-up-bg.png')" }}>
      <div className="mx-auto max-w-3xl">
        <header className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-purple-400">
            Your personal RPG
          </p>
          <h1 className="mt-2 text-4xl font-black">
            LEVEL <span className="text-purple-400">UP</span>
          </h1>
          <p className="mt-2 text-slate-400">
            Build habits. Complete quests. Earn XP.
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-purple-500/30 bg-slate-900 p-6">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-slate-400">CURRENT LEVEL</p>
              <h2 className="text-4xl font-black text-purple-400">
                {level}
              </h2>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400">TOTAL XP</p>
              <p className="text-2xl font-bold">{totalXP} XP</p>
            </div>
          </div>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-700">
            <div
              className="h-full rounded-full bg-purple-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-slate-400">
            {progress}/100 XP to next level
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-4 text-xl font-bold">Create Your Own Quest</h2>

          <input
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="Enter your task..."
            className="mb-3 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-purple-500"
          />

          <label className="mb-2 block text-sm text-slate-400">
            Choose XP reward
          </label>

          <select
            value={taskXP}
            onChange={(e) => setTaskXP(e.target.value)}
            className="mb-4 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
          >
            <option value="10">10 XP - Easy</option>
            <option value="20">20 XP - Normal</option>
            <option value="30">30 XP - Hard</option>
            <option value="50">50 XP - Epic</option>
            <option value="100">100 XP - Legendary</option>
          </select>

          <button
            onClick={addTask}
            className="w-full rounded-lg bg-purple-600 p-3 font-bold hover:bg-purple-500"
          >
            + Add Quest
          </button>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">Your Quests</h2>

          {habits.length === 0 && (
            <p className="text-slate-400">No quests yet. Create one above!</p>
          )}

          <div className="space-y-3">
            {habits.map((habit) => (
              <div
                key={habit.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4"
              >
                <div className="min-w-0">
                  <p className={habit.done ? "text-slate-500 line-through" : "font-semibold"}>
                    {habit.name}
                  </p>
                  <p className="mt-1 text-sm text-purple-400">
                    +{habit.xp} XP
                  </p>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => toggleTask(habit.id)}
                    className={`rounded-lg px-3 py-2 text-sm font-bold ${
                      habit.done
                        ? "bg-green-600"
                        : "bg-purple-600 hover:bg-purple-500"
                    }`}
                  >
                    {habit.done ? "Undo" : "Complete"}
                  </button>

                  <button
                    onClick={() => deleteTask(habit.id)}
                    className="rounded-lg bg-red-900 px-3 py-2 text-sm hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
