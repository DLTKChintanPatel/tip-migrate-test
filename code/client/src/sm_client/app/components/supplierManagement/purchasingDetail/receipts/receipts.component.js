'use strict';
import template from './receipts.html-modified.js';
import controller from './receipts.controller';

let receiptsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default receiptsComponent;