import {
  createContext
} from 'preact';

/**
 * @typedef { {
 *   parserDialect?: import('@orcheng/expression-editor').ParserDialect,
 *   builtins?: import('@orcheng/expression-editor').Variable[],
 *   dialect?: import('@orcheng/expression-editor').Dialect
 * } } FeelLanguageContextType
 */

/**
 * @type {import('preact').Context<FeelLanguageContextType>}
 */
const FeelLanguageContext = createContext({});

export default FeelLanguageContext;
