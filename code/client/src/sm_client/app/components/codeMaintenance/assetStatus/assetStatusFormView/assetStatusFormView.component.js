// LINT_TAG CA85A031E6C5AD868DF9AC895FD05F998C1A44C4B4CC4C54B5645F2E5173CC8A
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
