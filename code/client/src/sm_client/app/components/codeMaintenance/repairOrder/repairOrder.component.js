// LINT_TAG 9FFAC24E697A51D390631E8E7804BFFAA9623BC65C0602601A6CD2EF39623C00
'use strict';
import template from './repairOrder.html!text';
import controller from './repairOrder.controller';

let repairOrderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderComponent;