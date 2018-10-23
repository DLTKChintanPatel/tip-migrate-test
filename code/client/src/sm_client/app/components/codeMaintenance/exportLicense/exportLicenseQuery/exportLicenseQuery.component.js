// LINT_TAG FDAE40BDDF97AF24B50DD1BB6EE2FC5EF8D1D4295617DBD22A7891B31C53F9D6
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
