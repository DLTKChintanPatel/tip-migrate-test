// LINT_TAG 5B15D4CABB0003887B5A87E7B0C27542FA3D2153DA03E559F5E26E4790CBECDF
'use strict';
import template from './partCriticalityCodeFormView.html-modified.js';
import controller from './partCriticalityCodeFormView.controller';

let partCriticalityCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partCriticalityCodeFormViewComponent;
