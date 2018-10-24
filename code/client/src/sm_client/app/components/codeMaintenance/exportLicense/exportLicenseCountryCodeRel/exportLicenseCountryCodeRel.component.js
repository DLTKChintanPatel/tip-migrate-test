// LINT_TAG 327CBD2BA9301617135EEF26AB2BEB0CA22FC43D55373B282C98AACB93B906BF
'use strict';
import template from './exportLicenseCountryCodeRel.html!text';
import controller from './exportLicenseCountryCodeRel.controller';

let exportLicenseCountryCodeRelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicenseCountryCodeRelComponent;
