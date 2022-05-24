'use strict';
import template from './sfeList.html-modified.js';
import controller from './sfeList.controller';

let sfeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeListComponent;
