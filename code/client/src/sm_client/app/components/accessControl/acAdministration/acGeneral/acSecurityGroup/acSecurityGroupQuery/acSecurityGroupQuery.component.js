// LINT_TAG 6CEE7A81C5025571739B30A847B82A490AFB868802088F169EABFC3CD8D64DC5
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