// LINT_TAG 9420A89F8D2D4717BB8DF791BCDA216E4924CB3B55F0C6653B142C4DE2D11528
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
