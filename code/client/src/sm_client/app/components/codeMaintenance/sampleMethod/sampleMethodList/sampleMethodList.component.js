// LINT_TAG 3047744A0CACB377878F1DCD16F950CCF378250142181714A543CE2FB8B01350
'use strict';
import template from './sampleMethodList.html-modified.js';
import controller from './sampleMethodList.controller';

let sampleMethodListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodListComponent;
