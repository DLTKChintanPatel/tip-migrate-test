// LINT_TAG EF6B55D19028D88D68846F76AD06523BD5E9452DFE99B9626419FC2E07E99DEB
'use strict';
import template from './exportLicenseList.html!text';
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
