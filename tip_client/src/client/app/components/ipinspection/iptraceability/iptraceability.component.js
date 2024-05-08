'use strict';

import template from './iptraceability.html!text';
import controller from './iptraceability.controller';


let iptraceabilityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default iptraceabilityComponent;
