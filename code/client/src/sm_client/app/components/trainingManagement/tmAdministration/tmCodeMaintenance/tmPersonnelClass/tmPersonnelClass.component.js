'use strict';
import template from './tmPersonnelClass.html-modified.js';
import controller from './tmPersonnelClass.controller';

let tmPersonnelClassComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelClassComponent;