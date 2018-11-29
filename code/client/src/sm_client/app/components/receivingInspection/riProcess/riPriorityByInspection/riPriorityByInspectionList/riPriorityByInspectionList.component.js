// LINT_TAG E3216EF310FBB427881921F23277D2BC9D4002EEEF90CCE56D1B7C1198DFF2E7
'use strict';
import template from './riPriorityByInspectionList.html!text';
import controller from './riPriorityByInspectionList.controller';

let riPriorityByInspectionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByInspectionListComponent;
