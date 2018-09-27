// LINT_TAG 6B2F0D16AA70930417A4F84640FCBB03739F22F7C8BDB8554E0136CD996808A9
'use strict';
import template from './workOrderTypeQuery.html!text';
import controller from './workOrderTypeQuery.controller';

let workOrderTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeQueryComponent;
