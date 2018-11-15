// LINT_TAG 2F85CE251B61FACA053032063FD842182F05CCCA9485CFBBE984D2622EB9AF4C
'use strict';
import template from './amSpecificCriteria.html!text';
import controller from './amSpecificCriteriaState.controller';

let amSpecificCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaComponent;
