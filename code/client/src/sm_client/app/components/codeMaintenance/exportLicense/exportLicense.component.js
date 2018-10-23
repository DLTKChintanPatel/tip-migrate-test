// LINT_TAG 1D502594894DD17F5E1F69FEEAEE71A9EF19A04A0B2EE87872FFB428A07D926C
'use strict';
import template from './exportLicense.html!text';
import controller from './exportLicenseState.controller';

let exportLicenseComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseComponent;