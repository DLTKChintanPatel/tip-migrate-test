// LINT_TAG B8DF669411398A2998677593DC8E60D105C5C5C58A750C7974F96BD5A6DC3A42
'use strict';
import template from './exportLicenseQuery.html-modified.js';
import controller from './exportLicenseQuery.controller';

let exportLicenseQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseQueryComponent;
