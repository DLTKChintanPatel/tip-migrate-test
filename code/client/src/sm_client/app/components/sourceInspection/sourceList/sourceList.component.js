'use strict';
import template from './sourceList.html-modified.js';
import controller from './sourceList.controller';

let sourceListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceListComponent;
