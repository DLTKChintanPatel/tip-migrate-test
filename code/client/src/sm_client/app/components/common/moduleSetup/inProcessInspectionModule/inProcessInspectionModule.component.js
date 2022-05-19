// LINT_TAG DEA19D73DB0D405FFD9B625D7DCA36D20932D9E05F3C217345802D3370F0502B
'use strict';
import template from './inProcessInspectionModule.html-modified.js';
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
