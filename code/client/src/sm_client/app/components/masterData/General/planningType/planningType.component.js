// LINT_TAG F9E5F9B240F5CDC2C6837EAA7EC6CE958056E41CCA9023817F4A062A84E7A9EA
'use strict';
import template from './planningType.html-modified.js';
import controller from './planningTypeState.controller';

let planningTypeComponent = function() {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default planningTypeComponent;