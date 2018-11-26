// LINT_TAG 755250D64CAEB710ADA397D77971AF8D8015B6C785B6B7333CD943593703EB1
'use strict';
import template from './riPriorityByProjectList.html!text';
import controller from './riPriorityByProjectList.controller';

let riPriorityByProjectListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByProjectListComponent;
