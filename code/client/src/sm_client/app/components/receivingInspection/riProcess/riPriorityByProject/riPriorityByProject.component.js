// LINT_TAG 3AEC68D319A421EBD464E55B989693D1A22AF050CA0B26733EB90CFE0C2B84FA
'use strict';
import template from './riPriorityByProject.html!text';
import controller from './riPriorityByProjectState.controller';

let riPriorityByProjectComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByProjectComponent;