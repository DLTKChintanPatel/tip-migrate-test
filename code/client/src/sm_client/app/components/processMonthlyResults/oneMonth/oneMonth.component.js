'use strict';

import template from './oneMonth.html-modified.js';
import controller from './oneMonth.controller';

let oneMonthComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default oneMonthComponent;