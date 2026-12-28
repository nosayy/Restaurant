import test from 'node:test';import assert from 'node:assert/strict';import {createState,step,command} from '../src/sim/state.js';
test('continuous service and accounting',()=>{const s=createState();for(let i=0;i<1800;i++){step(s);if(s.stock<10)command(s,{type:'restock'});assert.equal(new Set(s.guests.map(g=>g.table)).size,s.guests.length);assert.equal(s.cash,500000+s.revenue-s.expenses);}assert.ok(s.served>=20);});
test('serialized state resumes identically',()=>{const s=createState();for(let i=0;i<37;i++)step(s);const b=JSON.parse(JSON.stringify(s));for(let i=0;i<100;i++){step(s);step(b);}assert.deepEqual(s,b);});
test('empty stock releases tables',()=>{const s=createState();s.stock=0;for(let i=0;i<100;i++)step(s);assert.equal(s.served,0);assert.ok(s.nextId>4);});

test('arrival gates prevent remote orders and service',()=>{const s=createState();const gate={guest:()=>false,waiter:()=>false};for(let i=0;i<60;i++)step(s,gate);assert.equal(s.guests.length,3);assert.ok(s.guests.every(g=>g.phase==='arriving'));gate.guest=()=>true;for(let i=0;i<30;i++)step(s,gate);assert.ok(s.guests.some(g=>g.phase==='ordering'));assert.equal(s.cook,null);gate.waiter=()=>true;for(let i=0;i<150;i++)step(s,gate);assert.ok(s.served>0);});

test('paid guests retain table until departure and cleaning',()=>{const s=createState();for(let i=0;i<200;i++){step(s);const g=s.guests.find(g=>g.phase==='departing');if(g){assert.equal(s.tables[g.table].guest,g.id);assert.ok(g.left>0);return;}}assert.fail('no departure');});
