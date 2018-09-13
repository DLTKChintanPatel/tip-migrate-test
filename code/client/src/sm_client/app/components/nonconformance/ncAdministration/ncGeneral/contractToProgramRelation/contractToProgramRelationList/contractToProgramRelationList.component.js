// LINT_TAG 6D7BD24F5DFDBB57D0607134362B0150AE404A6D0B7CDDAE4A0CF8DCBE4F01FD
'use strict';

import template from './contractToProgramRelationList.html!text';
import controller from './contractToProgramRelationList.controller';

let contractToProgramRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToProgramRelationListComponent;