// LINT_TAG 740C016D4C168B35F20CC030F442F93643FD655C2532B8B80FDC0CE7BF90477E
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
