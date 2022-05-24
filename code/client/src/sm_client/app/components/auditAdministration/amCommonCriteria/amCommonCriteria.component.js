// LINT_TAG DF74221FC100EE9D2ADA7306AE186AB49A3397D914650705EBD388FA9AFEC23F
'use strict';
import template from './amCommonCriteria.html-modified.js';
import controller from './amCommonCriteriaState.controller';

let amCommonCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaComponent;
