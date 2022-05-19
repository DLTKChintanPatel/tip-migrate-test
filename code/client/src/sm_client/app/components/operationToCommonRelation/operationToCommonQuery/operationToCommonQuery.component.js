'use strict';

import template from './operationToCommonQuery.html-modified.js';
import controller from './operationToCommonQuery.controller';

let operationToCommonQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationToCommonQueryComponent;
