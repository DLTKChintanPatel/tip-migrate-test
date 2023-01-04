// LINT_TAG 58D99D778F4600BAB3AEB69E88FD0094C9337251078737EA4114FED54C599686
'use strict';
import template from './exportLicenseCountryCodeRel.html-modified.js';
import controller from './exportLicenseCountryCodeRel.controller';

let exportLicenseCountryCodeRelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseCountryCodeRelComponent;
