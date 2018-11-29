// LINT_TAG CF3046F2BF9548F051AF57A33476ECD2741BFFF09878C2B6FC05BAC3A2A3C8
'use strict';
import template from './riPriorityByInspectionQuery.html!text';
import controller from './riPriorityByInspectionQuery.controller';

let riPriorityByInspectionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByInspectionQueryComponent;
