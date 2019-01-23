// LINT_TAG C1D3C2129BAA0DE54D83ADF8E00648F6702B22226CB0C31CB395538DD08236C9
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