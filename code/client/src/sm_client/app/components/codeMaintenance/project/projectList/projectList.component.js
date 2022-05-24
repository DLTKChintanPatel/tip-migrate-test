// LINT_TAG D07D5620FA6149F832E33A3622982AE41E77B38E5C5FB913BC3B59DB19BF4D13
'use strict';
import template from './projectList.html-modified.js';
import controller from './projectList.controller';

let projectListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default projectListComponent;
