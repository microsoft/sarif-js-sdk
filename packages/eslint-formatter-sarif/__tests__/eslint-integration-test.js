'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

describe('ESLint integration', () => {
  it('formats lint results and rule metadata from the ESLint CLI', () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'eslint-sarif-'));
    try {
      const source = path.join(directory, 'example.js');
      fs.writeFileSync(source, 'const unused = 1;\n');
      const config = path.join(directory, 'eslint.config.js');
      fs.writeFileSync(config, "module.exports = [{ rules: { 'no-unused-vars': 'error' } }];\n");

      const eslintPackage = require.resolve('eslint/package.json');
      const eslintCli = path.join(path.dirname(eslintPackage), 'bin', 'eslint.js');
      const formatter = path.resolve(__dirname, '../sarif.js');
      const result = spawnSync(
        process.execPath,
        [eslintCli, '--config', config, '--format', formatter, source],
        {
          cwd: directory,
          encoding: 'utf8',
          env: { ...process.env, ESLINT_USE_FLAT_CONFIG: 'true' },
        }
      );

      expect(result.error).toBeUndefined();
      expect(result.status).toBe(1);
      const log = JSON.parse(result.stdout);
      const run = log.runs[0];
      expect(run.tool.driver.version).toBe(require('eslint/package.json').version);
      expect(run.tool.driver.rules[0].id).toBe('no-unused-vars');
      expect(run.tool.driver.rules[0].helpUri).toContain('no-unused-vars');
      expect(run.results).toHaveLength(1);
      expect(run.results[0].ruleId).toBe('no-unused-vars');
      expect(run.results[0].ruleIndex).toBe(0);
      expect(run.results[0].level).toBe('error');
      expect(run.results[0].locations[0].physicalLocation.region.startLine).toBe(1);
    } finally {
      fs.rmSync(directory, { recursive: true, force: true });
    }
  });
});
