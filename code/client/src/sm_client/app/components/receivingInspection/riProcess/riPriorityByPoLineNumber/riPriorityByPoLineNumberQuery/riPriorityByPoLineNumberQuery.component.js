// LINT_TAG 712CD87EDDCB5090A74A522F924B82174C4C63EE978EEDD83955BD748C9759FA
'use strict';
import template from './riPriorityByPoLineNumberQuery.html!text';
import controller from './riPriorityByPoLineNumberQuery.controller';

let riPriorityByPoLineNumberQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPoLineNumberQueryComponent;
