// LINT_TAG 4BF32269A097683034B527A1B322F20E165BFCB9318E44A12A06F019E26DB134
'use strict';
import template from './assetLimitationFormView.html!text';
import controller from './assetLimitationFormView.controller';

let assetLimitationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetLimitationFormViewComponent;
