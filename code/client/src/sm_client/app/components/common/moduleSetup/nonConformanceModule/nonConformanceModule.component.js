// LINT_TAG A7E84FE419A354475409B8FFA064FF793B61A63A394E6E29DC6983714B029337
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
