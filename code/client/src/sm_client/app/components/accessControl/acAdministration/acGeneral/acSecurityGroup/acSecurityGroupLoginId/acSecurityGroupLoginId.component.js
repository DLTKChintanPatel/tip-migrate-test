// LINT_TAG F18D261B038328BFE34AEE736022AB24F7A79ADE337529F9F067B59452293B66
'use strict';

import template from './acSecurityGroupLoginId.html!text';
import controller from './acSecurityGroupLoginId.controller';

let acSecurityGroupLoginIdComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupLoginIdComponent;