// LINT_TAG 5DBF5269BDC0034EBBD9AB5B30D7C943C37E17DC8372D239B08C39A3937AC0CB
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
