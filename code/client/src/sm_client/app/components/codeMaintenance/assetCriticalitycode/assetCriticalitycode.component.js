// LINT_TAG 9B584D538BF37B5176AE20DCE4C607FD81BE65E420C3F0D4CB5244A04FC3EA71
'use strict';
import template from './assetCriticalitycode.html-modified.js';
import controller from './assetCriticalitycode.controller';

let assetCriticalitycodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetCriticalitycodeComponent;
