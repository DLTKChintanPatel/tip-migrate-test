// LINT_TAG 7253DD97DD54FF5212CAE3F9009030DEBF55DB0A8F1D71124E5C7CB92F94D914
'use strict';
import template from './spcParametersGeneral.html-modified.js';
import controller from './spcParametersGeneral.controller';

let spcParametersGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default spcParametersGeneralComponent;
