// LINT_TAG 4AC1B51DB2FE2DB69894537B019E0D4C1C4D3C9144EDEDC2B04B937C255EBE3A
'use strict';
import template from './customerTypeQuery.html!text';
import controller from './customerTypeQuery.controller';

let customerTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerTypeQueryComponent;
