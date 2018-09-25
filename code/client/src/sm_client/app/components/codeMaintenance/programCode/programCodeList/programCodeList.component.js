// LINT_TAG 69D19C4DE77456E554CC298408FDD6116AF08456105B4A29650839D4413EB3E2
'use strict';
import template from './programCodeList.html!text';
import controller from './programCodeList.controller';

let programCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeListComponent;
