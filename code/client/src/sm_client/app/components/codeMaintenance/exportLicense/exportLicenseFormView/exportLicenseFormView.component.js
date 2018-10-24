// LINT_TAG 79E4EF779A054CCAA081ABBB2C31C8342C0969329C922918C0EDF33E875F3B06
'use strict';
import template from './exportLicenseFormView.html!text';
import controller from './exportLicenseFormView.controller';

let exportLicenseFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseFormViewComponent;
