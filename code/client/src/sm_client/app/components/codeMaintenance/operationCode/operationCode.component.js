'use strict';

import template from './operationCode.html';
import controller from './operationCodeState.controller';

let operationCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationCodeComponent;
