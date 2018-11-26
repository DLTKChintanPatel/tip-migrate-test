// LINT_TAG FA200FF920501E703A3A307C0FE294FD4579A5AB84E1A32AF35DF146BE02CFA8
'use strict';
import template from './riPriorityByPoLineNumberFormView.html!text';
import controller from './riPriorityByPoLineNumberFormView.controller';

let riPriorityByPoLineNumberFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPoLineNumberFormViewComponent;
