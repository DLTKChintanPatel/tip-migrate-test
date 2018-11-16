// LINT_TAG 4FDE424CC1079E99721AC4C619684206925989DBBA6608B6C629A8B435CA6B87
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