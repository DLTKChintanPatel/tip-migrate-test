// LINT_TAG C2A335877890EBC0FFDA992D370DA88DE98EE70DE1AAB6EBEE8E2FE9E328EE18
'use strict';
import template from './environmentList.html-modified.js';
import controller from './environmentList.controller';

let environmentListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentListComponent;
