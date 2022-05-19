// LINT_TAG 710733574157EB86780C1701F1C40B88DC33E9988EC9D8E351E0478B46120D9F
'use strict';
import template from './riPriorityByInspectionList.html-modified.js';
import controller from './riPriorityByInspectionList.controller';

let riPriorityByInspectionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByInspectionListComponent;
