// LINT_TAG BE946D7986BF5FE9BF626D7D38FD8897A7749FFC13D66ECBF558445EE3167374
'use strict';
import template from './costWorkTypeFormView.html!text';
import controller from './costWorkTypeFormView.controller';

let costWorkTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeFormViewComponent;
