// LINT_TAG 60A329858D487B98E3585C4C5EBF2577C1CDAE1C9002A74021990636EA91AC58
'use strict';
import template from './correctiveActionCode.html!text';
import controller from './correctiveActionCode.controller';

let correctiveActionCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeComponent;