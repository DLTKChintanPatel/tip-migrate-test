// LINT_TAG DEDB1364539A8AB675F62F1E48DD765D0F4CB41671F7DF92AD1D714C0654C5A5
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