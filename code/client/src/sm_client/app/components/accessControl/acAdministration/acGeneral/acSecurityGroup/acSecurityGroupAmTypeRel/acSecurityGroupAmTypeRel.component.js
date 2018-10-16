// LINT_TAG BA4CDF9F7877DA3900C0B9470ACE7C41DDC43977405A04CA9B00E83FFCFB05B1
'use strict';

import template from './acSecurityGroupAmTypeRel.html!text';
import controller from './acSecurityGroupAmTypeRel.controller';

let acSecurityGroupAmTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupAmTypeRelComponent;