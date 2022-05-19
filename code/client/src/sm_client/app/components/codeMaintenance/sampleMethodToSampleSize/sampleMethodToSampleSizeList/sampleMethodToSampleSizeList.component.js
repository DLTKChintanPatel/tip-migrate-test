// LINT_TAG 7E8342B0911C80813EB4A73FCFEDC7996533B285F5E076820BCE6AB345F8CD86
'use strict';
import template from './sampleMethodToSampleSizeList.html-modified.js';
import controller from './sampleMethodToSampleSizeList.controller';

let sampleMethodToSampleSizeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodToSampleSizeListComponent;
