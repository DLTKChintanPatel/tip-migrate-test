// LINT_TAG 828B54BDB31974B5048741F17A7D8CBF4E44215DD1D652E6038AC317354DD1F3
'use strict';
import template from './repairOrderQuery.html-modified.js';
import controller from './repairOrderQuery.controller';

let repairOrderQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderQueryComponent;
