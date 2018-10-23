// LINT_TAG 7FE88248B0EBAA891D9F59C7BE2635B5EF6E61E72C144B68462B3451FFF108A8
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
