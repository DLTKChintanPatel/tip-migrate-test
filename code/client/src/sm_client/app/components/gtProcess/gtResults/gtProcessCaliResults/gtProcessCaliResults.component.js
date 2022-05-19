// LINT_TAG AAAF9B22C3B7725E0A4D2B6C83047A08D20F67C313957F1578705554EFB1AA8F
'use strict';
import template from './gtProcessCaliResults.html-modified.js';
import controller from './gtProcessCaliResults.controller';

let gtProcessCaliResultsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessCaliResultsComponent;
