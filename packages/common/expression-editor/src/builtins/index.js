import { domify } from 'min-dom';
import { orchengBuiltins } from '@orcheng/expression-builtins';

export const domifiedBuiltins = orchengBuiltins.map(builtin => ({
  ...builtin,
  info: () => domify(builtin.info),
}));
