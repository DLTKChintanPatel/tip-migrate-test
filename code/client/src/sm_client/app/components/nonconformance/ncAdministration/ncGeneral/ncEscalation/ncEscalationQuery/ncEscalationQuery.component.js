// LINT_TAG 7369AE0B0D11C9CD2AC3625294F84390CB8202EBBB727D7891AC324E68326978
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