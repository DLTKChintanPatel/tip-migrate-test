'use strict';

import template from './ncSerialNumbersAssign.html!text';
import controller from './ncSerialNumbersAssign.controller';

let ncSerialNumbersAssignComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncSerialNumbersAssignComponent;
