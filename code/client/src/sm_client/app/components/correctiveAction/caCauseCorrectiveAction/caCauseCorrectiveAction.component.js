'use strict';
import template from './caCauseCorrectiveAction.html!text';
import controller from './caCauseCorrectiveAction.controller';

let caCauseCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCauseCorrectiveActionComponent;