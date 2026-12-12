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

  // ajv standalone 产出为 CJS；追加同名 ESM 导出，别名目标才能被当作混合模块解析
  const m = /module\.exports = (\w+);/.exec(code);
  writeFile(filePath, m ? code + "\nexport default " + m[1] + ";\n" : code);

  return filePath;
}
