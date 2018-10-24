// LINT_TAG F8F64AB14A34A61015B7FA3F1F1CAF801EA9846D04C315D20684182D9343F3B2
'use strict';
import template from './exportLicenseQuery.html!text';
import controller from './exportLicenseQuery.controller';

let exportLicenseQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseQueryComponent;
