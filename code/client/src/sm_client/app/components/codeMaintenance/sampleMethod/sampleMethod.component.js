// LINT_TAG 16548EAF93CC1C9A77CAD0FB4442E1F5851910BDF07670590B16487683AADD44
'use strict';
import template from './sampleMethod.html!text';
import controller from './sampleMethodState.controller';

let sampleMethodComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodComponent;