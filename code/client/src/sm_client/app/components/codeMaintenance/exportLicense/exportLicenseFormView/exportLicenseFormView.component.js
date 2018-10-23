// LINT_TAG A2EE89C2DE0A5F5DD7DB9C8C223BC69E6BE0D74D86DF55B71F81B715DA863FD1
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
