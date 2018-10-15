// LINT_TAG 1B913617BC0A10859398875667EEA89A8ABF3FCA9EE0E24B655543B8EC4B9084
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