// LINT_TAG A2DD536440AB65805225B638C3BD0FB530AEC1EC8081884CC3D75B47E6269E7E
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
