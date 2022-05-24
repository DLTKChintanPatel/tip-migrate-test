// LINT_TAG 8D51B650689DD5DA0158A0432A5C9D4295752D8A8C2A4ABBF7CBFA7339C52E87
'use strict';
import template from './workShift.html-modified.js';
import controller from './workShiftState.controller';

let workShiftComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workShiftComponent;