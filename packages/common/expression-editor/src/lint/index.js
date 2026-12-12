import { cmQlexpressionLinter } from '@orcheng/expression-lint';
import { linter } from '@codemirror/lint';

export default [ linter(cmQlexpressionLinter()) ];
