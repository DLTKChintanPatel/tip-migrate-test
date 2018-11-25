// LINT_TAG 3CC25F34156323CB47D33A613845167573560B6F3C1906E7C455FA29BC2D25C4
'use strict';
import template from './riPriorityByPoLineNumber.html!text';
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