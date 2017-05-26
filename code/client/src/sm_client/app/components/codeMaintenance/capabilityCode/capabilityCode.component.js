'use strict';

import template from './capabilityCode.html!text';
import controller from './capabilityCode.controller';

let capabilityCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default capabilityCodeComponent;
