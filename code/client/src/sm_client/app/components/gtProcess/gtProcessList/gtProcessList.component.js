// LINT_TAG 5B8A78EF3BB61716BB1406DF6DA53F6B1F59A56F6B7B1473F5299E549080E160
'use strict';
import template from './gtProcessList.html-modified.js';
import controller from './gtProcessList.controller';

let gtProcessListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessListComponent;
