// LINT_TAG 30FF342359050D352D1BB883C55C434C0ED6F07400F485AA508B24CF425B2E9
'use strict';

import template from './ncEscalationResult.html!text';
import controller from './ncEscalationResult.controller';

let ncEscalationResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncEscalationResultComponent;