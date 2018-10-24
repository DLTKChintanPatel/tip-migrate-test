// LINT_TAG E6D07A1A5EFDB0505B2133A2BBD06B14DE41F78D63C69FB6A294F4758E127E65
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