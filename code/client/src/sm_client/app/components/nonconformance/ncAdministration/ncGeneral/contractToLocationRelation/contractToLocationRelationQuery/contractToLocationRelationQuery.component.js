'use strict';

import template from './contractToLocationRelationQuery.html-modified.js';
import controller from './contractToLocationRelationQuery.controller';

let contractToLocationRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToLocationRelationQueryComponent;