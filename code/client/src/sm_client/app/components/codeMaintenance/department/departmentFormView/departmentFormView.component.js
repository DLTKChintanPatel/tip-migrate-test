// LINT_TAG CF387277284900B523FE8943FA99ACFDDD9DF497D9AE9B57D2C2654BBD60C32F
'use strict';
import template from './departmentFormView.html-modified.js';
import controller from './departmentFormView.controller';

let departmentFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default departmentFormViewComponent;
