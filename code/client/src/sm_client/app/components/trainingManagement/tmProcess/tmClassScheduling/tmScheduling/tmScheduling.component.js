// LINT_TAG D009FEFF2974252CB367F49DE356117D2912B893F93CE694972AE14ED84790BF
'use strict';

import template from './tmScheduling.html-modified.js';
import controller from './tmScheduling.controller';

let tmClassSchedulingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmClassSchedulingComponent;
