// LINT_TAG C5BC1DDCBC3196EECA7BC33DD0C771FFFFECADF65B6A0541A15839651F3B2E54
'use strict';
import template from './inProcessInspectionModule.html!text';
import controller from './inProcessInspectionModule.controller';

let inProcessInspectionModuleComponent = function(){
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

export default inProcessInspectionModuleComponent;
