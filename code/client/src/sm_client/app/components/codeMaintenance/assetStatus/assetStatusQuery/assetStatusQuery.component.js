// LINT_TAG DFAE1CAD4CF0DE4301EE69E25E50255423C2A8E9A2B7D9FC1D6FE875DF07B9CA
'use strict';
import template from './assetStatusQuery.html!text';
import controller from './assetStatusQuery.controller';

let assetStatusQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusQueryComponent;
