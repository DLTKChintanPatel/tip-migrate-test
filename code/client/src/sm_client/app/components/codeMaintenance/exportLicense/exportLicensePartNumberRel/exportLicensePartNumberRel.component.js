// LINT_TAG 9C0E364C9C3CEAEC2EBBDC08765F1B0741F4781EEE6A91924513457CE910FEFB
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
