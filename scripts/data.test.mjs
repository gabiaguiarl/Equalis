import test from 'node:test';import assert from 'node:assert/strict';import {classes,completion,attention,intentionKey,trails} from '../data.js';
test('Conclusão usa estudantes elegíveis, sem confundir acertos',()=>{assert.equal(completion(classes['5a']),75);assert.equal(completion(classes['5b']),60);});
test('Cenários têm atenção e recomendações coerentes',()=>{for(const c of Object.values(classes)){assert.equal(attention(c),1);assert.ok(c.skills.some(([s,v])=>s===c.focus&&v<60));assert.ok(trails.some(t=>t.name===c.trail));assert.ok(c.completed<=c.students);}});
test('Intenções são isoladas por turma e idempotentes',()=>{const s=new Set();s.add(intentionKey('5a','ler'));s.add(intentionKey('5a','ler'));assert.equal(s.size,1);assert.equal(s.has(intentionKey('5b','ler')),false);});
