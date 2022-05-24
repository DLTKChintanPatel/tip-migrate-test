// LINT_TAG 18515EBE4FCEC6C05CADA5CBF452492CDD2F19EDB564A93C1047633E743C6F75
'use strict';
import template from './riPriorityByInspectionQuery.html-modified.js';
import controller from './riPriorityByInspectionQuery.controller';

let riPriorityByInspectionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByInspectionQueryComponent;
