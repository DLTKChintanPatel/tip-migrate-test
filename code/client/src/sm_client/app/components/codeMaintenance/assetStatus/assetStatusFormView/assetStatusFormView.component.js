// LINT_TAG 722F23F81FB6204111E0582B72EB70C4E1263B6519D660E71A614799259346EB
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
