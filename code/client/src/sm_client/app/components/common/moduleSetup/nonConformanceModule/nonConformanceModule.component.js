// LINT_TAG 27CE6D8715EC85B6208B56AA6E83D230D10B7025C7F4D167DC584A1D70C1FD21
'use strict';
import template from './nonConformanceModule.html!text';
import controller from './nonConformanceModule.controller';

let nonConformanceModuleComponent = function(){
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

export default nonConformanceModuleComponent;
