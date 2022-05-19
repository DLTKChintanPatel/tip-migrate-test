// LINT_TAG 1B3AFB99CF4E94721875735136A518D071DFD5AEF1D36E349E291FBD2734551C
'use strict';
import template from './repairFormView.html-modified.js';
import controller from './repairFormView.controller';

let repairFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairFormViewComponent;
