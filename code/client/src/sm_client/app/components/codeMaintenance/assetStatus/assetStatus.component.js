// LINT_TAG 6DA93EDE2669F7078A6712654ACB6D96B5CC4A9F570FE1D384D3B34208D5A5AB
'use strict';
import template from './assetStatus.html-modified.js';
import controller from './assetStatus.controller';

let assetStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusComponent;
