'use strict';

import template from './ncTypeSetupVoidRevReassign.html-modified.js';
import controller from './ncTypeSetupVoidRevReassign.controller';

let ncTypeSetupVoidRevReassignComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupVoidRevReassignComponent;