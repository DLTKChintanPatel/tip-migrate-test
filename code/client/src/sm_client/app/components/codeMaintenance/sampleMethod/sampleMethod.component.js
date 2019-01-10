// LINT_TAG CE3F9A7D1B3061508D9CF44BC30ACFE4FEA790BF2A886998B138DA1F771842E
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