// LINT_TAG F719DA988D00F7ED0040945203330251DDF12FCEDF3BD7367B7B5120EDA2F18E
'use strict';
import template from './procedureCodeList.html-modified.js';
import controller from './procedureCodeList.controller';

let procedureCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureCodeListComponent;
