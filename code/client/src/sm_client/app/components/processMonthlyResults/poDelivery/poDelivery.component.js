'use strict';

import template from './poDelivery.html-modified.js';
import controller from './poDelivery.controller';

let poDeliveryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default poDeliveryComponent;