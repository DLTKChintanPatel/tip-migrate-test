// LINT_TAG FFAEADE2E7C6F280799DBF090CE6B297B79B758B3FB6BDB49ECCBBF683620943
'use strict';
import template from './dispositionCodeFormView.html-modified.js';
import controller from './dispositionCodeFormView.controller';

let dispositionCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeFormViewComponent;
