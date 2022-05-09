'use strict';
import template from './workOrderTraveller.html';
import controller from './workOrderTraveller.controller';

let workOrderTravellerComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTravellerComponent;
