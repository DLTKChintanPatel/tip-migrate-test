// LINT_TAG 853241512D1BBB9639F4B5C8A0ECA8411D7B79481B358B8FD20CE596B997240
'use strict';
import template from './warehouseQuery.html-modified.js';
import controller from './warehouseQuery.controller';

let warehouseQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default warehouseQueryComponent;
