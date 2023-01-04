'use strict';
import template from './dmList.html-modified.js';
import controller from './dmList.controller';

let dmListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmListComponent;
