'use strict';

import template from './operationToCommonList.html-modified.js';
import controller from './operationToCommonList.controller';

let operationToCommonListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationToCommonListComponent;
