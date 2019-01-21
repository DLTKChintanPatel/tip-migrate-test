// LINT_TAG 67F816F3345ED356CA202E276A9D6EDAC3789384CE77DDFD280C4E948526F7E0
'use strict';
import template from './chLetterType.html!text';
import controller from './chLetterTypeState.controller';

let chLetterTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeComponent;