// LINT_TAG 5D901581C45DE5F0E48330AC0E343795366AF2ED6C8731BDD01D269CE0324B57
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
