// LINT_TAG A4BC7C7CBA680863E6B8519559B15CDE9F15707F55BFD667DA6C2EE6884367F4
'use strict';
import template from './riClauseList.html!text';
import controller from './riClauseList.controller';

let riClauseListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riClauseListComponent;
