// LINT_TAG 7239EF9C6071989D5C35F9CE4D8AA0029748182A32C92738AA150B5C420FF7F1
'use strict';
import template from './riPriorityByPartNumberQuery.html!text';
import controller from './riPriorityByPartNumberQuery.controller';

let riPriorityByPartNumberQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPartNumberQueryComponent;
