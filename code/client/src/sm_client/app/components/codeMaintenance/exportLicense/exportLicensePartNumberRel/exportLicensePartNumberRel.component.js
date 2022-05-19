// LINT_TAG 50174BBFFA207D91D2A4BB34D2465E90B9DF4EE594DC54D22046D4126A03EB2F
'use strict';
import template from './exportLicensePartNumberRel.html-modified.js';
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
