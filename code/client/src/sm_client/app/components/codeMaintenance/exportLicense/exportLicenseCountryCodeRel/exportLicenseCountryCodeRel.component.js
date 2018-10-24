// LINT_TAG E817135BC5EE2C014927235B9A1677BE4D27DCAB47F2A34DD627C2139A7771F4
'use strict';
import template from './exportLicenseCountryCodeRel.html!text';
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
