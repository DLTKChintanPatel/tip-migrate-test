// LINT_TAG 70C9F2788C62F2F577B6358B63D4E21BB9E06048EF45657861BB7E5A0784C3B5
'use strict';
import template from './exportLicense.html!text';
import controller from './exportLicenseState.controller';

let exportLicenseComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseComponent;