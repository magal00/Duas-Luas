import {readFileSync} from "node:fs";
import {parsePages,makePlan,audit,runTests} from "./motor.mjs";
const read=p=>readFileSync(new URL("../../"+p,import.meta.url),"utf8");
const pages=parsePages(read("docs/capitulo_III/roteiro_editorial_aprovado_2026-12-04.md")),manifest=JSON.parse(read("docs/manifesto_mestre_revista_III_26_artes.json"));
const ev=JSON.parse(read("scripts/motor_ilustracao/evidencia_06B.json"));
const action=process.argv[2]??"plan";
if(action==="plan")console.log(JSON.stringify(makePlan(pages,manifest),null,2));
else if(action==="test"){const r=runTests(pages,manifest,ev);console.log(JSON.stringify(r,null,2));if(r.some(x=>!x.pass))process.exitCode=1;}
else if(action==="audit"){const path=process.argv[3];const e=path?JSON.parse(readFileSync(path,"utf8")):ev;if(!pages[e.id])throw Error("ID desconhecido");console.log(JSON.stringify(audit(pages[e.id],e),null,2));}
else throw Error("Use plan, test ou audit [evidencia.json]");
