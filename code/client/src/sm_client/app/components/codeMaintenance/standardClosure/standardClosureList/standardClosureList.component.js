// LINT_TAG 55B2E195AED59A060CADFD1987135A13F624E60BD9E042B99B81951A064FECEA
'use strict';
import template from './standardClosureList.html-modified.js';
import controller from './standardClosureList.controller';

let standardClosureListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureListComponent;
