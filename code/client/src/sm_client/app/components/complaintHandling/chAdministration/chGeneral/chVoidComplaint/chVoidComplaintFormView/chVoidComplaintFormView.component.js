// LINT_TAG E33880EA7A3550D8A2EA35B80213A9380902C1F2EAAA0954392D21D4539CF801
'use strict';
import template from './chVoidComplaintFormView.html-modified.js';
import controller from './chVoidComplaintFormView.controller';

let chVoidComplaintFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chVoidComplaintFormViewComponent;
