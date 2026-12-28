import test from 'node:test';import assert from 'node:assert/strict';import {createState,step,command} from '../src/sim/state.js';
test('continuous service and accounting',()=>{const s=createState();for(let i=0;i<1800;i++){step(s);if(s.stock<10)command(s,{type:'restock'});assert.equal(new Set(s.guests.map(g=>g.table)).size,s.guests.length);assert.equal(s.cash,500000+s.revenue-s.expenses);}assert.ok(s.served>=20);});
test('serialized state resumes identically',()=>{const s=createState();for(let i=0;i<37;i++)step(s);const b=JSON.parse(JSON.stringify(s));for(let i=0;i<100;i++){step(s);step(b);}assert.deepEqual(s,b);});
test('empty stock releases tables',()=>{const s=createState();s.stock=0;for(let i=0;i<100;i++)step(s);assert.equal(s.served,0);assert.ok(s.nextId>4);});
