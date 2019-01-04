'use strict';

import template from './dmTypeEscalation.html!text';
import controller from './dmTypeEscalation.controller';

let dmTypeEscalationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTypeEscalationComponent;