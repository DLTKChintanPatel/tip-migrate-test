// LINT_TAG F07A5FDB7651F388D6450880B40E60580335A155950B0304C1FABF95FB578815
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