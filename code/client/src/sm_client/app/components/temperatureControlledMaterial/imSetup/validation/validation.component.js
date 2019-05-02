// LINT_TAG ED6262A624C52B5061D23404A894ACDBCF6AF33244D064A37DC9F190707D38DF
'use strict';
import template from './validation.html!text';
import controller from './validation.controller';

let validationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default validationComponent;
