// LINT_TAG 99CA5943A3334ADD73CA0DFD0109D8865D69A270977F3108B5DCCD5CAD07205C
'use strict';
import template from './chClosure.html-modified.js';
import controller from './chClosure.controller';

let chClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chClosureComponent;