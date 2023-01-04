// LINT_TAG B447518F28B4D95749890874F0708A950395F1D452A68C99BEAA4D9D32D7EB6C
'use strict';
import template from './dmEvaluation.html-modified.js';
import controller from './dmEvaluation.controller';

let dmEvaluationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmEvaluationComponent;