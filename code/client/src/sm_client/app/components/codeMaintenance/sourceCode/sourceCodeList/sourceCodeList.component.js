// LINT_TAG 5B430041C7F1F200D5A052B91A5CAF91A8943978B54AFA9AC47141682C2BED4E
'use strict';
import template from './sourceCodeList.html-modified.js';
import controller from './sourceCodeList.controller';

let sourceCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeListComponent;
