// LINT_TAG 6755AE89B871816D05D4F57788494E40F5F2B8C8519AC832B9A7ED4218702829
'use strict';
import template from './manufacturer.html!text';
import controller from './manufacturerState.controller';

let manufacturerComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerComponent;