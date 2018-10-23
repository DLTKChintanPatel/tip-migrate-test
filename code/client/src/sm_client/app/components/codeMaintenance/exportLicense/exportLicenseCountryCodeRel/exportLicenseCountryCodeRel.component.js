// LINT_TAG 123718AF981F808F663CFD4A3D2C5DD4C53975A4CA2186D2050A238048726086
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
