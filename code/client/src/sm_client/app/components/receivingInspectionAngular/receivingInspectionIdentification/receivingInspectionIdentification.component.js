// LINT_TAG AF58DF15562E4881CEE4FAEC79E689323623E474BC1555EC6280FF65DE450DBE
'use strict';
import template from './receivingInspectionIdentification.html-modified.js';
import controller from './receivingInspectionIdentification.controller';

let receivingInspectionIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default receivingInspectionIdentificationComponent;
