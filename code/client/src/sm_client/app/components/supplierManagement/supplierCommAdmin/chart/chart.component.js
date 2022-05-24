'use strict';
import template from './chart.html-modified.js';
import controller from './chart.controller';

let chartComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chartComponent;