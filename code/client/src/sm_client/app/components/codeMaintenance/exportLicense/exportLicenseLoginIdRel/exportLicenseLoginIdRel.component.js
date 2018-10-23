// LINT_TAG 12787DBF101BF24FFFC2E6D62583361DB48F89AB7235D5BE8087E9EEF4984CF8
'use strict';
import template from './exportLicenseLoginIdRel.html!text';
import controller from './exportLicenseLoginIdRel.controller';

let exportLicenseLoginIdRelComponent = function(){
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
