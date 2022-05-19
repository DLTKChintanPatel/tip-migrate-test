// LINT_TAG 912E8D99940759B84C720B0E82A25D8C75AE6B82F7A5F1D9BEE4E707D32B0AD2
'use strict';
import template from './assetClassificationList.html-modified.js';
import controller from './assetClassificationList.controller';

let assetClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetClassificationListComponent;
