// LINT_TAG 3E1B2225B0D5CEF286CE82B6B59E2E5BE2069F080373A910F9E56F7C18DC71C0
'use strict';
import template from './exportLicenseList.html!text';
import controller from './exportLicenseList.controller';

let exportLicenseListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseListComponent;
