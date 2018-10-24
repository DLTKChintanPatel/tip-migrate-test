// LINT_TAG 254D1C0ADBE5F5ADE5A65AB651EFD33EA74078404E33F58112114C1D6167736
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