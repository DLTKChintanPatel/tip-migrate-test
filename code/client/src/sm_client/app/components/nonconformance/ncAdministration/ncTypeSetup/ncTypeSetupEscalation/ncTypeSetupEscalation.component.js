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