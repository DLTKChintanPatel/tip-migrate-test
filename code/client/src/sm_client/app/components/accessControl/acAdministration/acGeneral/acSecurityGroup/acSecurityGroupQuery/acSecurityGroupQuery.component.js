// LINT_TAG E670A34FA9CC994D67758C82A0CB8327F1BACCA3DF72E9A6C083DF01FDCC4FA3
'use strict';

import template from './acSecurityGroupQuery.html-modified.js';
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