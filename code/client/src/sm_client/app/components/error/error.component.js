'use strict';
import template from './error.html-modified.js';
import controller from './error.controller';

let errorComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default errorComponent;
