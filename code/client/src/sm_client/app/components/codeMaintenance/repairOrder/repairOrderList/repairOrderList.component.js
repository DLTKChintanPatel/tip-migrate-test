'use strict';
import template from './repairOrderList.html!text';
import controller from './repairOrderList.controller';

let repairOrderListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderListComponent;
