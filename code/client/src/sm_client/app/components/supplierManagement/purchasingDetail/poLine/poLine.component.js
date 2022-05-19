'use strict';
import template from './poLine.html-modified.js';
import controller from './poLine.controller';

let poLineComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default poLineComponent;