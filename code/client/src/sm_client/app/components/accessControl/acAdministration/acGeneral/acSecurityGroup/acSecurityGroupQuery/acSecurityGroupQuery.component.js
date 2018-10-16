// LINT_TAG C51A625325BF9A915DB1AE8F4D4199B8C4B75AA534447018A992AD37D1269917
'use strict';

import template from './acSecurityGroupQuery.html!text';
import controller from './acSecurityGroupQuery.controller';

let acSecurityGroupQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupQueryComponent;