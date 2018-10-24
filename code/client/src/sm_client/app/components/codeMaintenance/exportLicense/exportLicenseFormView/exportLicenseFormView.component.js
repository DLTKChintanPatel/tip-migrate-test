// LINT_TAG 599EB67354B7EB8238A82232EAF2803D8F589D9EDB1C090CBD8774ACD9A5F11A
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
