import standaloneCode from 'ajv/dist/standalone/index.js';
import { writeFileSync as writeFile, mkdirSync as mkdir } from 'fs';
import { resolve, dirname } from 'path';

import validateOrcheng, { ajv as zeebeAjv } from '../src/validateOrcheng.js';


export function createStandaloneOrchengValidator() {
  const code = standaloneCode(zeebeAjv, validateOrcheng);
  const filePath = resolve('tmp', 'standaloneOrchengValidator.js');

  try {
    mkdir(dirname(filePath));
  } catch (err) {

    // ignore; directory may already exist
  }

  // ajv standalone 产出为 CJS；在 type:module 包内剥离 module.exports 并改为纯 ESM 导出，
  // 避免 rolldown 将裸 module.exports 混入 ESM 产物导致浏览器报 module is not defined
  const m = /module\.exports = (\w+);/.exec(code);
  const esmCode = m
    ? code.replace(/module\.exports(?:\.default)? = \w+;/g, '') + "\nexport default " + m[1] + ";\n"
    : code;
  writeFile(filePath, esmCode);

  return filePath;
}
