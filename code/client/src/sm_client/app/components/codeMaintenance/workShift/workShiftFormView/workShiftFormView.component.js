// LINT_TAG 15C223D7EB68E344CCF0EACECE675D143EA536966B9B644C73802F5AC0F056EB
'use strict';
import template from './workShiftFormView.html-modified.js';
import controller from './workShiftFormView.controller';

let workShiftFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workShiftFormViewComponent;
