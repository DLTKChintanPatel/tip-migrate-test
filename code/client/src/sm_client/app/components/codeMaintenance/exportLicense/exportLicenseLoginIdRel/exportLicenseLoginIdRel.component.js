// LINT_TAG 43F657698C5D62BBD0886B979F2D95A99690D67C858B0074E526C7C81CA856E4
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
