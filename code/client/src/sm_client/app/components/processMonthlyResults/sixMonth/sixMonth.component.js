'use strict';

import template from './sixMonth.html';
import controller from './sixMonth.controller';

let sixMonthComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sixMonthComponent;