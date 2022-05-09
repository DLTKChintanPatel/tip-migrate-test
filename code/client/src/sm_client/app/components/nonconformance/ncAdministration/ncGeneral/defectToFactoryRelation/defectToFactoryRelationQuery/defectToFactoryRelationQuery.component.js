'use strict';

import template from './defectToFactoryRelationQuery.html';
import controller from './defectToFactoryRelationQuery.controller';

let defectToFactoryRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectToFactoryRelationQueryComponent;