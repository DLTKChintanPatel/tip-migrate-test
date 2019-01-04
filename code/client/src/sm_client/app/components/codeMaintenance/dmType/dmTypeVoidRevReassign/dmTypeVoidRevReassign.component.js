'use strict';

import template from './dmTypeVoidRevReassign.html!text';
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