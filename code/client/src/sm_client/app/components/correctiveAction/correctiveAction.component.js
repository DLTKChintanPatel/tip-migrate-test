'use strict';
import template from './correctiveAction.html';
import controller from './correctiveActionState.controller';

let correctiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionComponent;