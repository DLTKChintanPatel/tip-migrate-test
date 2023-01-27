'use strict';
import template from './loginIdQuery.html-modified.js';
import controller from './loginIdQuery.controller';

let loginIdQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdQueryComponent;
