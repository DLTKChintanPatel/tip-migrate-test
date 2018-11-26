// LINT_TAG 4317B35B3C8A80A6ADD540611BED5AA58DBDF0597CBDBBC3B002A895DA2DFACB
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