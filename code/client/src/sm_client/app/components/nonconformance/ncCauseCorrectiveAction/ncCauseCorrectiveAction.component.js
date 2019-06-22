'use strict';
import template from './ncCauseCorrectiveAction.html!text';
import controller from './ncCauseCorrectiveAction.controller';

let ncCauseCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncCauseCorrectiveActionComponent;