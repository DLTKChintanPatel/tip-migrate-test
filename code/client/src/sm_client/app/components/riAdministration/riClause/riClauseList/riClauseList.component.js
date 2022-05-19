// LINT_TAG DCB64EAB06498052ECB2212E7386AE491CA6553641DE2A747D972572E92B7AA4
'use strict';
import template from './riClauseList.html-modified.js';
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
