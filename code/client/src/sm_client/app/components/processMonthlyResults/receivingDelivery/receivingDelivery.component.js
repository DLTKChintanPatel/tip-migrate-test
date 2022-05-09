'use strict';

import template from './receivingDelivery.html';
import controller from './receivingDelivery.controller';

let receivingDeliveryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default receivingDeliveryComponent;