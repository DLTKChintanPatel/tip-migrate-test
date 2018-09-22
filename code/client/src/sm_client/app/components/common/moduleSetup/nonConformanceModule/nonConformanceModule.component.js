// LINT_TAG 3BAF264A223C715490333784D9FDB456F7748B4F000B16F2A1D3BA5CF34525C1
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
