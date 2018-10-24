// LINT_TAG 2068CBF68E56F66FF88A1632FA9A62A052184EEDEDAEDA47DABABFE37FB5AD72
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
