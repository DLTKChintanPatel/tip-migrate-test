'use strict';

import template from './dmTypeVoidRevReassign.html-modified.js';
import controller from './dmTypeVoidRevReassign.controller';

let dmTypeVoidRevReassignComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTypeVoidRevReassignComponent;