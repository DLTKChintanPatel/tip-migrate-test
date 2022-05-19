'use strict';
import template from './workCenterQuery.html-modified.js';
import controller from './workCenterQuery.controller';

let workCenterQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workCenterQueryComponent;
