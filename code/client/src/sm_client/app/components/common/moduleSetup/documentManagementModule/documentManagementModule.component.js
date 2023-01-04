// LINT_TAG 95BB1731CBB9642ADCCE42FBFC806AFB834553C15DEDC050D515FEBA36C9278E
'use strict';
import template from './documentManagementModule.html-modified.js';
import controller from './documentManagementModule.controller';

let documentManagementModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default documentManagementModuleComponent;
