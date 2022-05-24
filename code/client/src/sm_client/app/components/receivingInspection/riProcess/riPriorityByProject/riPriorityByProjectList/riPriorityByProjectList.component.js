// LINT_TAG EA9151DEEE9D1AF23F1B0690A6AD7148059DCF89C5FAB09E83DDC3CC7C04E828
'use strict';
import template from './riPriorityByProjectList.html-modified.js';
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
