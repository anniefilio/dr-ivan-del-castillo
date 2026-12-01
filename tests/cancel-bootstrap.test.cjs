const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
test('private cancellation fragment is removed before analytics can load',()=>{
 const token='abcDEF123.'+'a'.repeat(64),calls=[],window={};
 vm.runInNewContext(fs.readFileSync(path.join(root,'assets/cancel-bootstrap.js'),'utf8'),{location:{hash:'#'+token,pathname:'/cancelar-cita/'},history:{replaceState:(...args)=>calls.push(args)},window});
 assert.deepEqual(calls[0],[null,'','/cancelar-cita/']);assert.equal(window.ClinicCancellationToken,token);
});
test('malformed cancellation fragment is scrubbed but never accepted',()=>{
 let clean=false;const window={};
 vm.runInNewContext(fs.readFileSync(path.join(root,'assets/cancel-bootstrap.js'),'utf8'),{location:{hash:'#bad-input',pathname:'/cancelar-cita/'},history:{replaceState:()=>{clean=true;}},window});
 assert(clean);assert.equal(window.ClinicCancellationToken,undefined);
});
