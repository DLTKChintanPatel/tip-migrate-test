// LINT_TAG 6BE1C6ED0D0B994AF67DF728C5AB98C5B0C8E15AE905325BDFAE31D3A50B85C5
'use strict';
import template from './processCode.html-modified.js';
import controller from './processCode.controller';

let processCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeComponent;