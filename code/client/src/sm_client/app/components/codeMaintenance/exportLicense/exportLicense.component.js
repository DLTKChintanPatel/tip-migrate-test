// LINT_TAG B0E57B2A734342C61C3DA06B9CB1A065C02384CEC3D72D2200C4164BBF8495B8
'use strict';
import template from './exportLicense.html-modified.js';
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