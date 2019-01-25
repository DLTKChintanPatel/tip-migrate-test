// LINT_TAG 1AF67F6D82712FFE0A0BCE57081433F9FAA66C21C0C4725480E07C8B3447EA7B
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
