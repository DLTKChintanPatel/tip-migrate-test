// LINT_TAG 85FAD8D34CC0E6C944A8D6EE1E5E51659A3D2DBEC9E6CF8E3CC2380FE12AC0F8
'use strict';
import template from './chLetterTypeClosing.html-modified.js';
import controller from './chLetterTypeClosing.controller';

let chLetterTypeClosingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeClosingComponent;
