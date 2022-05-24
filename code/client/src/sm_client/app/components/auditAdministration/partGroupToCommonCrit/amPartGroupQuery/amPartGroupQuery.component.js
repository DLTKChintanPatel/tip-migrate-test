'use strict';

import template from './amPartGroupQuery.html-modified.js';
import controller from './amPartGroupQuery.controller';

let amPartGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amPartGroupQueryComponent;
