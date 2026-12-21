const assert = require('node:assert/strict');
const source = require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const core = source.split('<script id="analysis">')[1].split('</script>')[0];
const analyze = require('node:vm').runInNewContext(core+'\nanalyze');
const linear = '0,1\n1,3\n2,5';
const fit = analyze(linear,'4','10');
assert.equal(fit.original,15);
assert.equal(fit.m,2);
assert.equal(fit.b,1);
assert.equal(fit.r2,1);
assert.equal(analyze(linear,'5','1').inside,true);
assert.equal(analyze(linear,'6','1').inside,false);
assert.equal(analyze(linear,'0','1').inside,false);
const noisy=analyze('0\t0\n1\t1\n2\t3','1','1');
assert.ok(Math.abs(noisy.r2-27/28)<1e-12);
assert.ok(Math.abs(noisy.rows[1][3]+1/3)<1e-12);
for(const bad of ['0,1\n1,2','0,0\n1,1\n1,2','0,2\n1,2\n2,2','0,3\n1,2\n2,1',linear+'\n3,',linear+'\n-1,2']){
  assert.throws(()=>analyze(bad,'1','1'));
}
for(const d of ['0','','NaN','0.5']) assert.throws(()=>analyze(linear,'1',d));
console.log('Calibration checks passed');
