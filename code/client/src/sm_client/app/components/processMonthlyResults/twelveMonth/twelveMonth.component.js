'use strict';

import template from './twelveMonth.html-modified.js';
import controller from './twelveMonth.controller';

let twelveMonthComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default twelveMonthComponent;