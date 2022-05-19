// LINT_TAG 9DC40341ABE6FB1683E2E55F1AB03C6BC2E4F02CD5E160D66F03AB3C227539CD
'use strict';
import template from './dashboard.html-modified.js';
import controller from './dashboard.controller';

let dashboardComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dashboardComponent;
