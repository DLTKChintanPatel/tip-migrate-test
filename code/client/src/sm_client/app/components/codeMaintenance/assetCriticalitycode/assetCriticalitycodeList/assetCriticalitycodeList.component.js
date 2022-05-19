// LINT_TAG CD131BCC7D70B77E2C0915A3797D3E4671A6AD3B107FB7BDCAA210312F0844B1
'use strict';
import template from './assetCriticalitycodeList.html-modified.js';
import controller from './assetCriticalitycodeList.controller';

let assetCriticalitycodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetCriticalitycodeListComponent;
