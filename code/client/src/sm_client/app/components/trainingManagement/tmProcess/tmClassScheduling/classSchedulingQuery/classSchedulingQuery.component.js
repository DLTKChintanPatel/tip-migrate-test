// LINT_TAG 64B9E9D60D80E5FAA3BE7712919BFD7B3560D3397400C11152D411977E913C60
'use strict';
import template from './classSchedulingQuery.html!text';
import controller from './classSchedulingQuery.controller';

let classSchedulingQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default classSchedulingQueryComponent;
