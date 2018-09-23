// LINT_TAG 1F78F3790B2ACC4B64E80A03C06C42349A06EB0333419249EFBE1D8EDE046D14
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
