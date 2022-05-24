// LINT_TAG A8C748A7CC3BA0837741BA9F70775D54B33EB1D32C15B9FC4668EA5D93EAA9C1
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
