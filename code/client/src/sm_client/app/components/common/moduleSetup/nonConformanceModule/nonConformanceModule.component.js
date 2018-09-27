// LINT_TAG 3100842A56AB170286F9F43303237C98BE8AC0EA099514B323B9A80C0DF89721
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
