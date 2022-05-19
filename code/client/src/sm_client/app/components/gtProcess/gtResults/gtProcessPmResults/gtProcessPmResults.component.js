// LINT_TAG 5D54C3D095CB62EB4F8B6DFCD7C0C977D2D2BCEEACAC5AAE7C41548E27CC0F2E
'use strict';
import template from './gtProcessPmResults.html-modified.js';
import controller from './gtProcessPmResults.controller';

let gtProcessPmResultsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessPmResultsComponent;
