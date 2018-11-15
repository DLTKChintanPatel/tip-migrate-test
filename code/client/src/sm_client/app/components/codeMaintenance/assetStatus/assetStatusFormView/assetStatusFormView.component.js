// LINT_TAG 2CD03602AFD9172CD665EA24285E0C258FE81728830EA59C33F377B5318F0522
'use strict';
import template from './assetStatusFormView.html!text';
import controller from './assetStatusFormView.controller';

let assetStatusFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusFormViewComponent;
