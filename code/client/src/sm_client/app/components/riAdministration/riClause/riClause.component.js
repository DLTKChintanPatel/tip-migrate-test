// LINT_TAG 42C0E132EDDA31C1B817560C049CEF0F3C1188EBB119750B7E921225464200C6
'use strict';
import template from './riClause.html-modified.js';
import controller from './riClauseState.controller';

let riClauseComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riClauseComponent;