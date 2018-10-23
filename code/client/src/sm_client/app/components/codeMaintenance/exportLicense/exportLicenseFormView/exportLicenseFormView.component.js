// LINT_TAG 154EC5E7DE27E49DAADA53EB0B47A4212D2DD5FD92D0F4E50E4DFA2D4F7962E2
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
