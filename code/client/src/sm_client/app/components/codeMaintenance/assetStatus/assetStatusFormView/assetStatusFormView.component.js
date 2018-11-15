// LINT_TAG B99E4F28A51C4D258713E666C111884796EE612888C8E30970676587D2BB9951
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
