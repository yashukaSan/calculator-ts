import { useState } from 'react'
import Mexp from 'math-expression-evaluator';
import './App.css'

type alphanum = string|number;

interface butts {
  value: alphanum,
  class: string,
  click: (val:alphanum)=>void;
}
const listStyle =
  "bg-pink-500 text-white text-center border-4 mt-1 border-red-800 text-5xl py-5 px- h-full justify-center items-center flex";

  function updateResult(val: number | string): void {
    const mexp = new Mexp();
    const screen: HTMLDivElement = document.querySelector("#output-screen")!;
    if(val==="clear"){
      screen.textContent = "";
      return;
    }
    if(screen.textContent[screen.textContent.length-1] === "."){
      return;
    }
    if(val==="total"){
      screen.textContent = String(mexp.eval(screen.textContent));
      return;
    }
    screen.textContent += val;
  }

const buttons: butts[] = [
  { value: "AC", class: listStyle, click: () => updateResult("clear") },
  { value: "/", class: listStyle, click: () => updateResult(" / ") },
  { value: "*", class: listStyle, click: () => updateResult(" * ") },
  { value: "<─", class: listStyle, click: () => updateResult("del") },
  { value: 1, class: listStyle, click: () => updateResult(1) },
  { value: 2, class: listStyle, click: () => updateResult(2) },
  { value: 3, class: listStyle, click: () => updateResult(3) },
  { value: "-", class: listStyle, click: () => updateResult(" - ") },
  { value: 4, class: listStyle, click: () => updateResult(4) },
  { value: 5, class: listStyle, click: () => updateResult(5) },
  { value: 6, class: listStyle, click: () => updateResult(6) },
  { value: "+", class: listStyle, click: () => updateResult(" + ") },
  { value: 7, class: listStyle, click: () => updateResult(7) },
  { value: 8, class: listStyle, click: () => updateResult(8) },
  { value: 9, class: listStyle, click: () => updateResult(9) },
  { value: "=", class: listStyle + " row-span-2", click: () => updateResult("total")},
  { value: 0, class: listStyle + " col-span-2", click: () => updateResult(0)},
  { value: ".", class: listStyle, click: () => updateResult(".") }
];



  function App() {

  return (
    <>
      <section
        id="center"
        className="bg-black m-4 p-10 rounded-xl text-4xl text-white"
      >
        Something here for you
      </section>
      <section className="dark:text-[#f0f0f0] dark:bg-red-400 m-2 p-8 rounded-xl text-xl">
        CALCULATOR
      </section>
      <section className="border-3 h-[52vh] w-[70vw] m-auto bg-black">
        <div
          id="output-screen"
          className=" bg-green-300 text-right text-6xl flex justify-end align-right items-center font-bold h-[8vh] w-full border-3"
        ></div>
        <div>
          <ul className="grid grid-cols-4 grid-flow-row gap-2">
            {buttons.map((but) => (
              <li key={but + "-s"} className={but.class}>
                <button onClick={()=>but.click}>{but.value}</button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default App
