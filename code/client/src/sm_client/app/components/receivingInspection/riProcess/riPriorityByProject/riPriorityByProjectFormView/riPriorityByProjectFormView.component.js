// LINT_TAG 569CEF44B0ABC8E958585359F1EDDE2A92E2CB9CB8F9941E2BDE146E94FF7F44
'use strict';
import template from './riPriorityByProjectFormView.html-modified.js';
import controller from './riPriorityByProjectFormView.controller';

let riPriorityByProjectFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByProjectFormViewComponent;
