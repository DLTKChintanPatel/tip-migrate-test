// LINT_TAG CF29749BF1ADDE2018671E68BF440F1E1A5FF5CBF357FF567FE1FB4620E1528D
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