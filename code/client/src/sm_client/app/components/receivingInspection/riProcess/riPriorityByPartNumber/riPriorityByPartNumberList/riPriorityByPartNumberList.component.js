// LINT_TAG 49DDFE8314EF162334E728117EAB3042806A73EF0B9399F8B91FAA33EABAF1BB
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
