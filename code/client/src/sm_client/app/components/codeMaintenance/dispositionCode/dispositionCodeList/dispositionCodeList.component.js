// LINT_TAG 17B20A193EB4FAD6C24A4D3CA1DE0114C71F1EA5BE74CA2D4A82DD6D755FFA63
'use strict';
import template from './dispositionCodeList.html-modified.js';
import controller from './dispositionCodeList.controller';

let dispositionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeListComponent;
