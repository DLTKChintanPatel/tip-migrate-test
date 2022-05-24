'use strict';
import template from './complaintCodeFormView.html-modified.js';
import controller from './complaintCodeFormView.controller';

let complaintCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default complaintCodeFormViewComponent;
