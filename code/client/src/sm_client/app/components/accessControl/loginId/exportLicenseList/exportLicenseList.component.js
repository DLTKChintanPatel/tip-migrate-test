// LINT_TAG A0AFB3CB03F59FB80E4228E31F0CA12F042FC8AD862D20941877FFCA795B8E33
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
