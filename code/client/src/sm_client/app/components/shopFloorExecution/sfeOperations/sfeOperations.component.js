'use strict';
import template from './sfeOperations.html-modified.js';
import controller from './sfeOperations.controller';

let sfeOperationsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeOperationsComponent;
