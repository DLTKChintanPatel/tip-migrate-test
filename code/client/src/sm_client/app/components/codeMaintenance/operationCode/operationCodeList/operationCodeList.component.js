'use strict';

import template from './operationCodeList.html-modified.js';
import controller from './operationCodeList.controller';

let operationCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationCodeListComponent;
