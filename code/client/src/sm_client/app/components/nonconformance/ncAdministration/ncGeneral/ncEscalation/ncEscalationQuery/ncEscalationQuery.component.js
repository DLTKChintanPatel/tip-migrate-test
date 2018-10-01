// LINT_TAG 887D1445B2E85DD9A0AAC139B9E08895EDC5A65EAC3F5084E98F90C4D087FFE9
'use strict';

import template from './ncEscalationQuery.html!text';
import controller from './ncEscalationQuery.controller';

let ncEscalationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncEscalationQueryComponent;