// LINT_TAG F75CA33DE2CD74FC144B8492DEF70F3266850FD9D588E56FC50C2DF39721D2DD
'use strict';
import template from './riPriorityByPoLineNumberList.html!text';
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
