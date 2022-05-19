'use strict';
import template from './tmPersonnelClassQuery.html-modified.js';
import controller from './tmPersonnelClassQuery.controller';

let tmPersonnelClassQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelClassQueryComponent;
