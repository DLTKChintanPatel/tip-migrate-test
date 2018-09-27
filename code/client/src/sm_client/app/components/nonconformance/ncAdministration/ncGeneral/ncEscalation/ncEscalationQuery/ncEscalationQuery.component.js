// LINT_TAG 2B46B60EA08E9994F7C7DCB4FB05321B4B71C56D1AC97C05F0CF2D1497BAC5BE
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