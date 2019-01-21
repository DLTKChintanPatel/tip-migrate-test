// LINT_TAG 4745EBA426B50B410B9EBF621E010190CE1269FCF099C531C84984C0044D2BAA
'use strict';
import template from './processCode.html!text';
import controller from './processCode.controller';

let processCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeComponent;