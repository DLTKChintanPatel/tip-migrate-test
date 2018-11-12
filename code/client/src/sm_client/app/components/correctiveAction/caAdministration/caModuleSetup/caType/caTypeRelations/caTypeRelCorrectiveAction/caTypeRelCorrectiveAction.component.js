// LINT_TAG 97CA273CF81FF532EFD3C7BD04E5B8C65B45304B2CCC2F53ED1C730FC603FDEE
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