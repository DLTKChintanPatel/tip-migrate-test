// LINT_TAG 31B1430FDEEBE47AA8903483BF1D55D3795D2522ECDA77144353CFF3307336B6
'use strict';
import template from './chEvaluation.html!text';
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