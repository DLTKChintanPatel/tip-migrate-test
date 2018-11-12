// LINT_TAG 492562DF3290D88098BA66268AA8ABB36A9AACBB1509E16F1CF1954E2A70F465
'use strict';
import template from './RIInitiation.html!text';
import controller from './RIInitiation.controller';

let RIInitiationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			okfunction: '@',
		},
		bindToController: true
	};
};

export default RIInitiationComponent;
