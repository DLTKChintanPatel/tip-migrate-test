// LINT_TAG 27ED570F738387A09ADC10AE0C303A2C62FAA4CBD2E72CC0620A5E3668348EF3
'use strict';
import template from './gageRRSummary.html-modified.js';
import controller from './gageRRSummary.controller';

let gageRRSummaryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gageRRSummaryComponent;
