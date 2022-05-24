// LINT_TAG F7F66A900522A4BFD204BFBAE704842ED29EAF1822E113DB851C3604956B1D9E
'use strict';
import template from './standardTextList.html-modified.js';
import controller from './standardTextList.controller';

let standardTextListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextListComponent;
