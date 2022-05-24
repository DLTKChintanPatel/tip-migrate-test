// LINT_TAG D2D6BD6C0EC42E0C3A31A01E60A08AB9FE4B52E882F31DAA001FB47DBA3D0764
'use strict';
import template from './keywordList.html-modified.js';
import controller from './keywordList.controller';

let keywordListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keywordListComponent;
