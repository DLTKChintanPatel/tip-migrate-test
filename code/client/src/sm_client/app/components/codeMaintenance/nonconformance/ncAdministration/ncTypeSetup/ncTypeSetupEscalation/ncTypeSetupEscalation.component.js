// LINT_TAG FFAA72FA053466417F13EAA80600EB2B395F1FE59677F03273AC3F59EC2985C6
'use strict';

import template from './ncTypeSetupEscalation.html!text';
import controller from './ncTypeSetupEscalation.controller';

let ncTypeSetupEscalationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupEscalationComponent;