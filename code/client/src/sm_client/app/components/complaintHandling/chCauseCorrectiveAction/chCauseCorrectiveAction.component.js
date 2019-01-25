// LINT_TAG E7C9F35979932073C27FC3BA2AC8A21C807A546552AE42416C98B20AF749F55F
'use strict';
import template from './chCauseCorrectiveAction.html!text';
import controller from './chCauseCorrectiveAction.controller';

let chCauseCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chCauseCorrectiveActionComponent;