'use strict';
import template from './binLocation.html-modified.js';
import controller from './binLocation.controller';

let binLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default binLocationComponent;