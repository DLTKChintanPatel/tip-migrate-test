'use strict';

import template from './operationCode.html!text';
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
