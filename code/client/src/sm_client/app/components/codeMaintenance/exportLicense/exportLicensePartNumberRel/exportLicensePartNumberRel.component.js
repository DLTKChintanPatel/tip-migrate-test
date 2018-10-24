// LINT_TAG 3949515F5B30AD528FBBBFFC1837B1882DCBB9BE28A52C89AE0267F7F76757F1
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
