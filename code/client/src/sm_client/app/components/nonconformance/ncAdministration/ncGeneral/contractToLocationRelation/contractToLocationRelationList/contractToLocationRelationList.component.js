'use strict';

import template from './contractToLocationRelationList.html';
import controller from './contractToLocationRelationList.controller';

let contractToLocationRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToLocationRelationListComponent;