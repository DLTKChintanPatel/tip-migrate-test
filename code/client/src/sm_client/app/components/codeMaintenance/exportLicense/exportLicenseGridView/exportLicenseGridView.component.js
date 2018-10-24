// LINT_TAG 9FD832B23C2332CF53D00F1EE11CFECD5CFBA325959F2D13CAE801CDF955BEB6
'use strict';
import template from './exportLicenseGridView.html!text';
import controller from './exportLicenseGridView.controller';

let exportLicenseGridViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseGridViewComponent;
