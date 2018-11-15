// LINT_TAG D2257A765B6F79D68A8D762DCEDBB8B2F4E3523969F2B304E4AE18F280EF51E
'use strict';
import template from './caTypeRelCorrectiveAction.html!text';
import controller from './caTypeRelCorrectiveAction.controller';

let caTypeRelCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelCorrectiveActionComponent;