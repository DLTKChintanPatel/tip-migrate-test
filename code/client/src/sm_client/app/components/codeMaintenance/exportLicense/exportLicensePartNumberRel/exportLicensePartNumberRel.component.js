// LINT_TAG 273CF5A2F1AAEC2B83BD2F047949FF8679393524C4488A2AF141E30131DDA606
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
