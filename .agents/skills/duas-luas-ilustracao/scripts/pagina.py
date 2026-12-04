#!/usr/bin/env python3
"""Consulta o roteiro do Capítulo III e o inventário das ilustrações."""
import argparse, json, re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
ROTEIRO=ROOT/"references"/"dialogos_aprovados.md"
CONTROLE=ROOT/"controle_paginas.json"
PAT=re.compile(r"^#{1,2}\s+PÁGINA\s+(\d{2}[AB]?)/20\s+[—-]\s+(.+?)\s*$",re.MULTILINE)
def paginas():
    s=ROTEIRO.read_text(encoding="utf-8")
    m=list(PAT.finditer(s))
    return {x.group(1):{"titulo":x.group(2),"texto":s[x.start():m[i+1].start() if i+1<len(m) else len(s)].strip()} for i,x in enumerate(m)}
def main():
    p=argparse.ArgumentParser()
    p.add_argument("acao",choices=["listar","mostrar","proxima","status"])
    p.add_argument("id",nargs="?")
    p.add_argument("novo_status",nargs="?",choices=["pendente","gerada","aprovada"])
    a=p.parse_args()
    data=json.loads(CONTROLE.read_text(encoding="utf-8")); roteiro=paginas()
    if a.acao=="listar":
        for x in data["paginas"]:
            print(x["id"],x["imagem"],roteiro.get(x["id"],{}).get("titulo","[conferir roteiro]"))
    elif a.acao=="mostrar":
        if a.id not in roteiro:p.error("Página ausente do roteiro; informe ID válido")
        print(roteiro[a.id]["texto"])
    elif a.acao=="proxima":
        x=next((x for x in data["paginas"] if x["imagem"]=="pendente"),None)
        print(x["id"] if x else "Nenhuma pendente; revisar prévias")
    else:
        if not a.id or not a.novo_status:p.error("Uso: status 06B gerada|pendente|aprovada")
        x=next((x for x in data["paginas"] if x["id"]==a.id),None)
        if x is None:p.error("Página inválida")
        if x["imagem"]=="aprovada" and a.novo_status!="aprovada":
            p.error("Imagem aprovada: alteração bloqueada sem revisão editorial")
        if a.novo_status=="aprovada":
            p.error("Aprovação deve ser registrada manualmente após confirmação expressa e validação do arquivo no GitHub")
        x["imagem"]=a.novo_status
        CONTROLE.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
        print(a.id,a.novo_status)
if __name__=="__main__":main()
