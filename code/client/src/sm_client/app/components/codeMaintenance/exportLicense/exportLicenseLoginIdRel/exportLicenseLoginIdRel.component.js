// LINT_TAG B6EF7EE7732DC0DC356DDC4C586B71BBBEF569016A34CF557EC7433081615454
'use strict';
import template from './exportLicenseLoginIdRel.html!text';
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
