// LINT_TAG 26054ED94E2032AB380B67CAA38D4EF1672F93A91E8F797956DC21CF4405CB4D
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
