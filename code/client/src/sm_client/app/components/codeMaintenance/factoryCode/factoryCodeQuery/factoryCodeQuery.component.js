// LINT_TAG DCF7F9270EF77033D3AEF774DDC42E0E02B6898EE0F1BE3D450B951C47D47F4A
'use strict';
import template from './factoryCodeQuery.html-modified.js';
import controller from './factoryCodeQuery.controller';

let factoryCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeQueryComponent;
