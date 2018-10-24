// LINT_TAG 98FE11551CF3DF12C9245F407ADDBE10224C59BF3A0943D16A6766F0794D9BEC
'use strict';
import template from './exportLicensePartNumberRel.html!text';
import controller from './exportLicensePartNumberRel.controller';

let exportLicensePartNumberRelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicensePartNumberRelComponent;
