// LINT_TAG AAE64AB5D8ADB90BE809A55C6152D47D45D02C6C9E8E631E8A9EBCD6D38BEFE6
'use strict';
import template from './amTypeActivation.html!text';
import controller from './amTypeActivation.controller';

let amTypeActivationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeActivationComponent;
