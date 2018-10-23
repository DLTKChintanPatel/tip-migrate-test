// LINT_TAG 450A861E675F8268423405E2E3047F402A42E7A2B537B40B17A9F451395D4759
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
