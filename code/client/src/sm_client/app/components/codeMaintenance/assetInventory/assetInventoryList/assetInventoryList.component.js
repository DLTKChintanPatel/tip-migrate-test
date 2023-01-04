// LINT_TAG 912E8D99940759B84C720B0E82A25D8C75AE6B82F7A5F1D9BEE4E707D32B0AD2
'use strict';
import template from './assetInventoryList.html-modified.js';
import controller from './assetInventoryList.controller';

let assetInventoryListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetInventoryListComponent;
