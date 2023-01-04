'use strict';
import template from './header.html-modified.js';
import controller from './header.controller';

let headerComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default headerComponent;