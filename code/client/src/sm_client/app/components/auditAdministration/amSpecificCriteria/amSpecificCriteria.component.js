// LINT_TAG FA91B2B183E2F3D91A1CB22A4AEE4C943F111A46BD048118713A4272BBBFB6DE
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
