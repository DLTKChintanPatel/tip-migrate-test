// LINT_TAG A58491690A95988174A8C47E329C0D6B8E938BC26628E05331F36C209ED60E7E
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
