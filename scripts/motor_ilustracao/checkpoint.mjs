export function verifyCheckpoint(record, expected, bytesMeta, rerunAudit){
 if(record.id!==expected.id||record.attempt!==expected.attempt||record.sourceHash!==expected.sourceHash||record.profileHash!==expected.profileHash||record.evidence?.file?.sha256!==bytesMeta.sha256)throw Error("Checkpoint divergente");
 const actual=rerunAudit({...record.evidence,file:bytesMeta});
 if(JSON.stringify(actual)!==JSON.stringify(record.result))throw Error("Resultado de checkpoint inconsistente");
 return actual;
}
