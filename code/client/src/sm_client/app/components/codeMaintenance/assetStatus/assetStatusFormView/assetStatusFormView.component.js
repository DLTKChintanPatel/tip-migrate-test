// LINT_TAG 1E0D7E04E5EC98C77AD997448630FDA52FA90B2FCBEF6ECBA5C95C47F773BFC3
'use strict';
import template from './assetStatusFormView';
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
