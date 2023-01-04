// LINT_TAG 8D1D23877B70845795509ECF17EAC40B4758684A6D4FF6A4CF506132D8398AEF
'use strict';
import template from './exportLicenseList.html-modified.js';
import controller from './exportLicenseList.controller';

let exportLicenseListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseListComponent;
