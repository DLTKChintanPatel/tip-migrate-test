// LINT_TAG CADEC6820A0E16611DFBDA5D94AFA36288AAD8F3475A388B141FAE558FA32BB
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