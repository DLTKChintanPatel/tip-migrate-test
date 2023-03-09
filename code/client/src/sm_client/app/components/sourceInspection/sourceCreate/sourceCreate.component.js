// LINT_TAG 4CFF8001DE317474394DCC0D7132023A52E13A254D2B3979EEE1A82219A1C2B1
'use strict';
import template from './sourceCreate.html-modified.js';
import controller from './sourceCreate.controller';

let sourceCreateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCreateComponent;
