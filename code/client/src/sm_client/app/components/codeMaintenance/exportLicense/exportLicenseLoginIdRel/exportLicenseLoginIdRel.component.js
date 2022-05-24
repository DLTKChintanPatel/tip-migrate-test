// LINT_TAG B623EB18385C3D5F95D60056F1A21DC916C693711DC4FEB5D5ED4B2B88C6BF65
'use strict';
import template from './exportLicenseLoginIdRel.html-modified.js';
import controller from './exportLicenseLoginIdRel.controller';

let exportLicenseLoginIdRelComponent = function () {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseLoginIdRelComponent;
