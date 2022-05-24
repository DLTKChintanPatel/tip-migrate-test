// LINT_TAG 32E70EDC3616DC5F9439B343E11C5E814E470F2E54192688E9EEF026C2E10B4A
'use strict';
import template from './chLetterType.html-modified.js';
import controller from './chLetterTypeState.controller';

let chLetterTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeComponent;