// LINT_TAG 5DF4B2C2356EAB0D5255F856ADCDEB5AFEF9547C8FE482076771597897DE0284
'use strict';
import template from './criteriaStatusFormView.html-modified.js';
import controller from './criteriaStatusFormView.controller';

let criteriaStatusFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaStatusFormViewComponent;
