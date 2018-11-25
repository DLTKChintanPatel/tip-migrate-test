// LINT_TAG 410F89338DA9EE04DA2631DCC4535DA17E73105B0F17FB37FC54175DA52A3187
'use strict';
import template from './riPriorityByPartNumberList.html!text';
import controller from './riPriorityByPartNumberList.controller';

let riPriorityByPartNumberListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPartNumberListComponent;
