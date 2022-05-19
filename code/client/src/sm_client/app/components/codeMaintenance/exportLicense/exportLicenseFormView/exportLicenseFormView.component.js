// LINT_TAG 6EA27B9DBA32C070ACC51863D0AAE2A099E0F740E796E7E5547C8ACEE92691C
'use strict';
import template from './exportLicenseFormView.html-modified.js';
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
