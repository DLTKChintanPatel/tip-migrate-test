// LINT_TAG 58D48C9845366AE20663A655615EDCE7FC8CF4ECE7637F56465630CCDAD28DB1
'use strict';
import template from './gtTypeIntegration.html-modified.js';
import controller from './gtTypeIntegration.controller';

let gtTypeIntegrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtTypeIntegrationComponent;
