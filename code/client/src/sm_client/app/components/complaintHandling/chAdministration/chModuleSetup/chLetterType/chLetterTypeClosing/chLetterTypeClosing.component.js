// LINT_TAG 8A8EC76D9D57DE055F2D6AF4CEFBFD0F6B4BB1EBE53D6056340192623873264
'use strict';
import template from './chLetterTypeClosing.html!text';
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
