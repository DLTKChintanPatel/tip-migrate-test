// LINT_TAG BF9487F81A87C2E5E1A8E91D72C0A0C9CC0AD21783729CBCF2F433A2FE466363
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
