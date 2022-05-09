'use strict';

import template from './threeMonth.html';
import controller from './threeMonth.controller';

let threeMonthComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default threeMonthComponent;