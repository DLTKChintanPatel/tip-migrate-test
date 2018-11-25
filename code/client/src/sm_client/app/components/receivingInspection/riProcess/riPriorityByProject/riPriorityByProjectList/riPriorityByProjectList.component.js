// LINT_TAG 24ED478B8F565294F27E692DE8B1E1EAFDD3E771E5CD086245B71D44BF6EE9A9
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
