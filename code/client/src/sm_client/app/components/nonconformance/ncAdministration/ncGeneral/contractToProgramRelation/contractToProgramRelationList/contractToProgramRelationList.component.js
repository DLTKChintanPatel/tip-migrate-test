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