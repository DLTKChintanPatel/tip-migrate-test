'use strict';

import template from './amProcessQuery.html-modified.js';
import controller from './amProcessQuery.controller';

let amProcessQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amProcessQueryComponent;
