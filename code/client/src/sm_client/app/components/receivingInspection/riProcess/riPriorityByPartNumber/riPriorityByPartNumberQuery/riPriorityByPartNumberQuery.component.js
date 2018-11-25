// LINT_TAG 84CBE21E8F7DD8215B4DD672E91E576B89648215AF5CF1BDA8A18DFA21E03FAC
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
