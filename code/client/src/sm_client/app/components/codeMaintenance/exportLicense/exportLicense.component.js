// LINT_TAG 5A3E53E03C2FDBA9399F90CEF4FCF900F8BC16209D6632CFCF875C9C3185E3DC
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