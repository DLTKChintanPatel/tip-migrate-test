'use strict';

import template from './operationCodeDetails.html-modified.js';
import controller from './operationCodeDetails.controller';

let operationCodeDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationCodeDetailsComponent;
