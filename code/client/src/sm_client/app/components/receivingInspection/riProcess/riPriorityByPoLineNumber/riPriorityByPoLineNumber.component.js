// LINT_TAG 22039C138948FF217D334C6B53DDC7C65A0A81BA362D3933A74E1B7F07895F54
'use strict';
import template from './riPriorityByPoLineNumber.html-modified.js';
import controller from './riPriorityByPoLineNumberState.controller';

let riPriorityByPoLineNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPoLineNumberComponent;