import { useState } from "react";
import { products, money, categories } from "@/data/products";
import { cost, change } from "@/store/shop";
import { Grid, Qty } from "../products/cards";
const budget = ["₹500", "₹1000", "₹1500", "Any budget"];
export function Finder({ gift = false }) {
  const questions = gift
    ? [
        ["Occasion", "Birthday", "Anniversary", "Housewarming"],
        ["Recipient", "Friend", "Partner", "Parent"],
        ["Budget", ...budget],
        ["Preferred gift", ...categories],
      ]
    : [
        [
          "Which room are you decorating?",
          "Bedroom",
          "Living room",
          "Bathroom",
          "Balcony",
        ],
        ["How much sunlight?", "Low", "Bright indirect", "Full sun"],
        ["Plant experience?", "Beginner", "Experienced"],
        ["How often can you water?", "Occasionally", "Regularly"],
        ["Do you have pets?", "Yes", "No"],
        ["Budget", ...budget],
      ];
  const [answers, set] = useState<string[]>([]),
    step = answers.length,
    current = questions[step],
    cap = Number(answers[gift ? 2 : 5]?.slice(1)) || Infinity;
  const score = (id: number) =>
    gift
      ? Number(
          [
            [8, 14, 19, 23, 29, 32, 34, 41, 44],
            [2, 16, 20, 21, 25, 30, 31, 35, 42],
            [0, 1, 7, 13, 18, 26, 36, 40, 43, 46],
          ][questions[0].indexOf(answers[0]) - 1]?.includes(id),
        ) *
          3 +
        Number(
          [
            [3, 4, 12, 21, 23, 32, 38, 41],
            [5, 11, 20, 25, 30, 31, 42, 45],
            [2, 7, 16, 22, 26, 35, 36, 47],
          ][questions[1].indexOf(answers[1]) - 1]?.includes(id),
        ) *
          2
      : Number(products[id].dry === (answers[3] === "Occasionally")) * 3 +
        Number(products[id].care === "Easy" && answers[2] === "Beginner") * 3 +
        Number(
          [
            [1, 4, 8],
            [0, 5, 7],
            [9, 11, 2],
            [12, 13, 18],
          ][questions[0].indexOf(answers[0]) - 1]?.includes(id),
        ) *
          2;
  const result = products
    .filter(
      (p) =>
        p.stock &&
        p.price <= cap &&
        (gift
          ? p.category === answers[3]
          : p.plant &&
            (answers[4] !== "Yes" || p.pet) &&
            (answers[1] === "Bright indirect"
              ? p.group === 0
              : p.sunlight.startsWith(answers[1]))),
    )
    .sort((a, b) => score(b.id) - score(a.id))
    .slice(0, 4);
  return (
    <section className="stack quiz">
      <h1>{gift ? "Gift Finder" : "Find Your Perfect Plant"}</h1>
      {current ? (
        <>
          <small>
            {step + 1} / {questions.length}
          </small>
          <h3>{current[0]}</h3>
          <div className="row wrap justify-center">
            {current.slice(1).map((x) => (
              <button
                className="btn outline"
                key={x}
                onClick={() => set([...answers, x])}
              >
                {x}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <h3>
            {result.length
              ? "Your matches"
              : "Try a different light level, category or budget"}
          </h3>
          {!!result.length && <Grid items={result} />}
          <button onClick={() => set([])}>Start over</button>
        </>
      )}
      {step > 0 && (
        <button onClick={() => set(answers.slice(0, -1))}>Back</button>
      )}
    </section>
  );
}
export function Builder() {
  const [parts, set] = useState<number[]>(Array(10).fill(0)),
    [size, wrap] = useState("Ivory"),
    [note, write] = useState("");
  const line = {
    id: 20 + parts.findIndex(Boolean),
    q: 1,
    size: size + " wrap",
    note,
    parts,
  };
  return (
    <section>
      <Heading />
      <div className="split">
        <div>
          {products.slice(20, 30).map((p, i) => (
            <div className="item" key={p.id}>
              <img width="64" src={p.images[0]} alt="" />
              <span>
                {p.name}
                <p>{p.stock ? money(p.price) + " / 5 stems" : "Sold out"}</p>
              </span>
              <Qty
                n={parts[i]}
                min={0}
                max={p.stock}
                update={(q) => set(parts.map((x, j) => (i === j ? q : x)))}
              />
            </div>
          ))}
        </div>
        <div className="stack self-start sticky top-24">
          <h3>Your bouquet · {money(cost(line))}</h3>
          <div
            className="row wrap p-6"
            style={{
              background: {
                Ivory: "#eee4ce",
                Rose: "#e9c4ba",
                Sage: "#a8b5a2",
              }[size],
            }}
          >
            {parts.map(
              (q, i) =>
                q > 0 && (
                  <div key={i}>
                    <img
                      className="rounded-full"
                      width="82"
                      src={products[i + 20].images[0]}
                      alt={products[i + 20].name}
                    />
                    {q * 5} stems
                  </div>
                ),
            )}
            {!cost(line) && "Choose flowers to begin"}
          </div>
          <label>
            Wrapping colour
            <select value={size} onChange={(e) => wrap(e.target.value)}>
              <option>Ivory</option>
              <option>Rose</option>
              <option>Sage</option>
            </select>
          </label>
          <textarea
            placeholder="Gift message (session only)"
            maxLength={200}
            value={note}
            onChange={(e) => write(e.target.value)}
          />
          <button
            className="btn"
            disabled={!cost(line)}
            onClick={() => change(line, -1, true)}
          >
            Add bouquet to bag
          </button>
        </div>
      </div>
    </section>
  );
}
function Heading() {
  return <h1>Build your own bouquet</h1>;
}
