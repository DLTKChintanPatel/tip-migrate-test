// LINT_TAG BF03D5952234A43882624EA4499264D9C8CCF2A9845351EBE2EDFAF5003D2101
'use strict';
import template from './riClauseToCommonCrit.html-modified.js';
import controller from './riClauseToCommonCrit.controller';

let riClauseToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riClauseToCommonCritComponent;