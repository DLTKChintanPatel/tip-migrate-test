'use strict';

import template from './operationCodeQuery.html-modified.js';
import controller from './operationCodeQuery.controller';

let operationCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationCodeQueryComponent;
