// LINT_TAG 8731121FB0E503DF8092CE45982AE8E6B82E92EEDAE142B038FAA55B2599721C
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