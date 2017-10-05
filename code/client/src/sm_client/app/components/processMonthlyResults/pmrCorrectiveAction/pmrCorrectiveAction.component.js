'use strict';

import template from './pmrCorrectiveAction.html!text';
import controller from './pmrCorrectiveAction.controller';

let pmrCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default pmrCorrectiveActionComponent;