// LINT_TAG B5197AE2E26A0724F33CB8E5162EA72AADF8D91200F5C59CA64DCF3307C687CC
'use strict';
import template from './defectLocationQuery.html-modified.js';
import controller from './defectLocationQuery.controller';

let defectLocationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationQueryComponent;
