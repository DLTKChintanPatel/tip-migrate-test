// LINT_TAG BFF8B45B343D6DA8CFEF96AA09D9ED23DFB726A40EB0041FE0282A20C444AFB3
'use strict';
import template from './assetCriticalitycodeFormView.html-modified.js';
import controller from './assetCriticalitycodeFormView.controller';

let assetCriticalitycodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetCriticalitycodeFormViewComponent;
