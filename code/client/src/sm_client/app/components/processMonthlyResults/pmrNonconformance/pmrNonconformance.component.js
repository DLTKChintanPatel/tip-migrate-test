'use strict';

import template from './pmrNonconformance.html!text';
import controller from './pmrNonconformance.controller';

let pmrNonconformanceComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default pmrNonconformanceComponent;