'use strict';
import template from './ncCauseCorrectiveAction.html-modified.js';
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