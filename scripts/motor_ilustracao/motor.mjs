function parsePages(script){
 const blocks=[...script.matchAll(/^#{1,2}\s+PÁGINA\s+(\d{2}[AB]?)\/20\s+[—-]\s+(.+?)\s*$/gm)];
 const pages={};
 for(let i=0;i<blocks.length;i++){const x=blocks[i],id=x[1];if(pages[id])throw Error("ID duplicado "+id);
 const section=script.slice(x.index+x[0].length,blocks[i+1]?.index??script.length).split(/^---\s*$/m)[0];
 const dialogue=[...section.matchAll(/^\*\*(Mago|Anão):\*\*\s*—\s*(.+?)\s*$/gm)].map((m,i)=>({n:i+1,speaker:m[1],text:m[2]}));
 const effects=[...section.matchAll(/^\*\*Efeito sonoro:\s*(.*?)\*\*\s*$/gm)].map(m=>m[1]);
 pages[id]={id,title:x[2],dialogue,effects};
 }return pages;
}

function makePlan(pages,manifest){
 const expected=["01","02","03","04","05","06A","06B","07A","07B","08A","08B","09A","09B","10A","10B","11","12","13","14A","14B","15","16","17","18","19","20"];
 const ids=manifest.imagens.map(x=>x.id);
 if(ids.length!==26||new Set(ids).size!==26||expected.some(x=>!ids.includes(x)||!pages[x])||Object.keys(pages).length!==26)throw Error("Inventário divergente");
 const protectedIds=manifest.imagens.filter(x=>x.aprovacao_autor||x.arquivo_aprovado||String(x.estado_visual).startsWith("aprovada")).map(x=>x.id);
 const archived=manifest.imagens.filter(x=>x.arquivo_aprovado).map(x=>x.id);
 return {total:26,protectedIds,archived,queue:expected.filter(x=>!protectedIds.includes(x)),pilot:["06B","07A","07B","08B"].filter(x=>!protectedIds.includes(x))};
}

function audit(page,evidence){
 const failures=[],pending=[];
 const fail=(x)=>failures.push(x);
 if(page.id!==evidence.id)fail("ID");
 if(page.title!==evidence.title)fail("TITLE");
 if(!Array.isArray(evidence.dialogue)||evidence.dialogue.length!==page.dialogue.length)fail("COUNT");
 for(const [i,w] of page.dialogue.entries()){let got=evidence.dialogue?.[i];if(!got||got.n!==w.n||got.text!==w.text)fail("TEXT_"+w.n);if(!got||got.speaker!==w.speaker)fail("SPEAKER_"+w.n);}
 if(JSON.stringify(evidence.effects??[])!==JSON.stringify(page.effects))fail("EFFECTS");
 if(evidence.file?.format!=="PNG"||!(evidence.file?.height>evidence.file?.width)||evidence.file?.integrity!==true||!/^[a-f0-9]{64}$/.test(evidence.file?.sha256??""))fail("FILE");
 const required=["magicInactive","noPrematureReveal","identity","equipment","layout","typography","balloonLegibility"];
 for(const key of required){if(evidence.visual?.[key]===false)fail("VISUAL_"+key);else if(evidence.visual?.[key]!==true)pending.push("VISUAL_"+key);}
 if(evidence.independentVisualAudit!==true)pending.push("INDEPENDENT_AUDIT");
 if(evidence.historicalReferencesVerified!==true)pending.push("HISTORICAL_REFERENCES");
 return {id:page.id,failures,pending,status:failures.length?"CORRIGIR":pending.length?"PENDENTE":"VALIDACAO_TECNICA",authorApproved:false,publishable:false};
}

function runTests(pages,manifest,evidence){
 let results=[];function check(name,condition){results.push({name,pass:!!condition});}
 let p=makePlan(pages,manifest), page=pages["06B"], clone=x=>JSON.parse(JSON.stringify(x));
 check("26 IDs únicos",p.total===26&&Object.keys(pages).length===26);
 check("7 aprovadas protegidas incluindo 06A",p.protectedIds.length===7&&p.protectedIds.includes("06A"));
 check("19 pendentes; 6 arquivadas",p.queue.length===19&&p.archived.length===6);
 check("12 falas 06B",page.dialogue.length===12);
 check("Revisão dezembro página 02",pages["02"].dialogue.some(x=>x.text.includes("O décimo primeiro eu ainda tinha na mão")));
 check("Efeitos página 20",pages["20"].effects.length===3);
 check("Piloto atual detecta tipografia",audit(page,evidence).failures.includes("VISUAL_typography"));
 let e=clone(evidence);e.dialogue[0].speaker="Anão";e.dialogue[1].speaker="Mago";check("Rejeita locutores invertidos",["SPEAKER_1","SPEAKER_2"].every(x=>audit(page,e).failures.includes(x)));
 e=clone(evidence);e.dialogue[11].text=e.dialogue[11].text.replace("ter tentado","er tentado");check("Rejeita palavra defeituosa",audit(page,e).failures.includes("TEXT_12"));
 e=clone(evidence);e.file.width=1312;e.file.height=1199;check("Rejeita horizontal",audit(page,e).failures.includes("FILE"));
 e=clone(evidence);e.dialogue.pop();check("Rejeita omissão",audit(page,e).failures.includes("COUNT"));
 e=clone(evidence);e.id="06A";check("Rejeita rota errada",audit(page,e).failures.includes("ID"));
 e=clone(evidence);e.dialogue[0].n=2;check("Rejeita ordem errada",audit(page,e).failures.includes("TEXT_1"));
 e=clone(evidence);e.visual.noPrematureReveal=false;check("Rejeita spoiler",audit(page,e).failures.includes("VISUAL_noPrematureReveal"));
 e=clone(evidence);e.visual.typography=true;check("Não libera auditoria incompleta",audit(page,e).status==="PENDENTE");
 e=clone(evidence);for(const k of Object.keys(e.visual))e.visual[k]=true;e.independentVisualAudit=true;e.historicalReferencesVerified=true;let a=audit(page,e);check("Validação técnica não aprova/publica",a.status==="VALIDACAO_TECNICA"&&!a.authorApproved&&!a.publishable);
 return results;
}

export {parsePages,makePlan,audit,runTests};
