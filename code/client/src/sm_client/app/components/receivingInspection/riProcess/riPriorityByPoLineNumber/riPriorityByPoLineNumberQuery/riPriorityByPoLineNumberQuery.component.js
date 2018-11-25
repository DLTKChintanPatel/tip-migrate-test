// LINT_TAG F7582CBF72C21430FB14A899341CEDC5D8529B99B64AA9C82D68CD507230777E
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
