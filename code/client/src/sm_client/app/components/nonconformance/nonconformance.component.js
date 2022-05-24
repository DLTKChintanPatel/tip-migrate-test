'use strict';
import template from './nonconformance.html-modified.js';
import controller from './nonconformanceState.controller';

let nonconformanceComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default nonconformanceComponent;