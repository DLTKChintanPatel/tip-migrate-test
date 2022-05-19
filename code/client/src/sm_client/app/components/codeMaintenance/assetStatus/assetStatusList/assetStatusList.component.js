// LINT_TAG 9D079B2B826628E8B94FDE0665C766AE6CD2765C7FC35B34356C15C7A6C0F970
'use strict';
import template from './assetStatusList.html-modified.js';
import controller from './assetStatusList.controller';

let assetStatusListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusListComponent;
