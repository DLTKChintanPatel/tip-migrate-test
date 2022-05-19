// LINT_TAG 9DCEFC44A3C34E741C627CCBDACA98E5C4234BBB13E6D41403F4D7BFAA00C6DE
'use strict';
import template from './processCodeList.html-modified.js';
import controller from './processCodeList.controller';

let processCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeListComponent;
