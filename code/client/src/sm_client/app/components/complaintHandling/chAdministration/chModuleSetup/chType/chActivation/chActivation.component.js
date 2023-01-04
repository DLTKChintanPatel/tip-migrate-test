// LINT_TAG 83F362A163B232EE35AB744A18CCB13D6451A2AA4385F89BF2ADE493BB0FFC53
'use strict';
import template from './chActivation.html-modified.js';
import controller from './chActivation.controller';

let activationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default activationComponent;