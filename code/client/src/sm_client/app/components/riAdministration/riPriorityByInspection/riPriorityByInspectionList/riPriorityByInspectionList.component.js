// LINT_TAG D468129A311B9F884196B9F4D267684E4A6FB4A9C3BE4669E2B6474D574BFC17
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
