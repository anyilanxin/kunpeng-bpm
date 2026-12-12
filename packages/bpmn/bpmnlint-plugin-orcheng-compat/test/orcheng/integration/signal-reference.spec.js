const { expect } = require('chai');

const Linter = require('bpmnlint/lib/linter');

const NodeResolver = require('bpmnlint/lib/resolver/node-resolver');

const { readModdle } = require('../../helper');

describe('integration - signal-reference', function() {

  [
    '8.3'
  ].forEach(function(version) {

    let linter;

    beforeEach(function() {
      linter = new Linter({
        config: {
          extends: `plugin:@orcheng/bpmnlint-plugin-orcheng-compat/camunda-cloud-${ version.replace('.', '-') }`
        },
        resolver: new NodeResolver()
      });
    });


    describe(`Camunda Cloud ${ version }`, function() {

      describe('no errors', function() {

        it('should not have errors', async function() {

          // given
          const { root } = await readModdle('test/orcheng/integration/signal-reference.bpmn');

          // when
          const reports = await linter.lint(root);

          // then
          expect(reports[ '@orcheng/orcheng-compat/signal-reference' ]).not.to.exist;
        });

      });


      describe('errors', function() {

        it('should have errors', async function() {

          // given
          const { root } = await readModdle('test/orcheng/integration/signal-reference-errors.bpmn');

          // when
          const reports = await linter.lint(root);

          // then
          expect(reports[ '@orcheng/orcheng-compat/signal-reference' ]).to.exist;
        });

      });

    });

  });

});