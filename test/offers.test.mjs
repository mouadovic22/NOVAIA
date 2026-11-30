import test from "node:test";
import assert from "node:assert/strict";
import {calculate,estimate,offers} from "../lib/offers.ts";

test("the eight approved offers retain their list prices",()=>{
 assert.deepEqual(offers.map(offer=>offer[3]),[790,2490,6900,590,990,550,5900,null]);
 assert.equal(estimate("training",3),2970);
 assert.equal(estimate("partner",6),3540);
 assert.equal(estimate("pilot",2),2490);
 assert.equal(estimate("engineering",1),null);
});
test("ROI applies adoption and subtracts the initial investment once",()=>{
 assert.deepEqual(calculate(20,30,60,50,900),{hours:5,monthly:300,annual:2700,payback:3});
 assert.equal(calculate(20,30,60,0,900).payback,null);
});
