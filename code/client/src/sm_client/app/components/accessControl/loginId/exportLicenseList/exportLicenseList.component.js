// LINT_TAG F1760DC3C2C4AAD3E38EFC94354B622B4652BDBB6D7081EDCB7EDC9A4BC06A5A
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
