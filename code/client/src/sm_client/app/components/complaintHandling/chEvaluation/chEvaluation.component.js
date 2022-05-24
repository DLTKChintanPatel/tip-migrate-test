// LINT_TAG 53859BDB11FD9767BDB5944F1558CD6A2434DF9536FF5F24E7FED8D1DE4DDA8F
'use strict';
import template from './chEvaluation.html-modified.js';
import controller from './chEvaluation.controller';

let chEvaluationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chEvaluationComponent;