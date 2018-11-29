// LINT_TAG 8F951113657AF253967B6E6C1C90F8976CB120914D51507813B3F20E0043D993
'use strict';
import template from './riPriorityByInspection.html!text';
import controller from './riPriorityByInspectionState.controller';

let riPriorityByInspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByInspectionComponent;
