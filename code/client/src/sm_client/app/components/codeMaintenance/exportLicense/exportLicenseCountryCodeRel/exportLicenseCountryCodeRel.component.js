// LINT_TAG 528814E1C816C021B8BF8CFB0EEAC9E5F0318E1F97E0ADD33FC64692FC30C2A3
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
