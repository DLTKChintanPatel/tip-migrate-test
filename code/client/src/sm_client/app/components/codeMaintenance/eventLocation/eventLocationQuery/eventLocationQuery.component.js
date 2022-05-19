// LINT_TAG C0133ACFD0307FB5D3EE0055F2101D7DDEEC4413AE6D9CB579B3C849A596BD91
'use strict';
import template from './eventLocationQuery.html-modified.js';
import controller from './eventLocationQuery.controller';

let eventLocationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default eventLocationQueryComponent;
