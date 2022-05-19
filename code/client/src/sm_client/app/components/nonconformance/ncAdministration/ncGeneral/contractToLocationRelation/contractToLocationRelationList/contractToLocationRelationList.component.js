'use strict';

import template from './contractToLocationRelationList.html-modified.js';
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