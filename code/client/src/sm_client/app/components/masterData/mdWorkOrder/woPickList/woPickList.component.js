'use strict';
import template from './woPickList.html-modified.js';
import controller from './woPickList.controller';

let woPickListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default woPickListComponent;
