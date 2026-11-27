import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rangeBuckets,rangeSeries,inRange} from '../services/report-service.ts';
const now=new Date('2026-11-27T20:00:00Z'); // Nov 28, 04:00 Manila
const tx=[{kind:'expense',amount:500,date:'2026-11-27T17:00:00Z'},{kind:'allowance',amount:900,date:'2026-11-20T02:00:00Z'},{kind:'expense',amount:300,date:'2026-01-10T02:00:00Z'},{kind:'expense',amount:100,date:'2025-11-10T02:00:00Z'}];
test('ranges bucket by Manila day or month and end today',()=>{
 assert.equal(rangeBuckets('1w',now).length,7);assert.equal(rangeBuckets('1m',now).length,30);
 const y=rangeBuckets('1y',now);assert.equal(y.length,12);assert.equal(y[0].key,'2025-12');assert.equal(y[11].key,'2026-11');
 assert.equal(rangeSeries(tx,'1w',now).at(-1).spent,500); // 17:00Z is Nov 28 in Manila
 const year=rangeSeries(tx,'1y',now);assert.equal(year[11].spent,500);assert.equal(year[11].received,900);assert.equal(year[1].spent,300);
 assert.equal(inRange(tx,'1w',now).length,1);assert.equal(inRange(tx,'1m',now).length,2);assert.equal(inRange(tx,'1y',now).length,3);
});
