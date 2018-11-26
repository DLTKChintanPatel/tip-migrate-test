// LINT_TAG 6B95346EC7FA12ACF8EAD6BAF4787948894FB1AE0F00B60FEC8472584F3B96E0
'use strict';
import template from './riPriorityByPoLineNumberList.html!text';
import controller from './riPriorityByPoLineNumberList.controller';

let riPriorityByPoLineNumberListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPoLineNumberListComponent;
