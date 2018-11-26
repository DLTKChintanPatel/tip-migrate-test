// LINT_TAG ECE5B0CB443BAC92145CA8F8A7CA37A255A7BE47E05EE91C855B943852BE6725
'use strict';
import template from './riPriorityByProjectQuery.html!text';
import controller from './riPriorityByProjectQuery.controller';

let riPriorityByProjectQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByProjectQueryComponent;
