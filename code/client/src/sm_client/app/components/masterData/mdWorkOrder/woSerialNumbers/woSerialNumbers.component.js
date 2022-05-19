'use strict';
import template from './woSerialNumbers.html-modified.js';
import controller from './woSerialNumbers.controller';

let woSerialNumbersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default woSerialNumbersComponent;
