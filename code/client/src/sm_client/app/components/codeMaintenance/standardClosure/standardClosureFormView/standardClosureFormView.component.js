// LINT_TAG 55B46598D990B8C80137B084D9E79707789CF5F2014F9C6D3AB9792C9541116D
'use strict';
import template from './standardClosureFormView.html-modified.js';
import controller from './standardClosureFormView.controller';

let standardClosureFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureFormViewComponent;
