// LINT_TAG 6C701895E824A30A823625356F33DF19523B42ABDECAF5A9B48DB5DCCD385E12
'use strict';
import template from './riPriorityByPoLineNumberList.html-modified.js';
import controller from './riPriorityByPoLineNumberList.controller';

let riPriorityByPoLineNumberListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPoLineNumberListComponent;
