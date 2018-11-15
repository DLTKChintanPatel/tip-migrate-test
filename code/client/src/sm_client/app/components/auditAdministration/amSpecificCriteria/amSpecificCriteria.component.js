// LINT_TAG 9FEECE08C58EE8861E54186DD2EF1CF2C3A2B9CD50269C172693B75F281937EA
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
