'use strict';
import template from './sfeOrderStatus.html-modified.js';
import controller from './sfeOrderStatus.controller';

let sfeOrderStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeOrderStatusComponent;
