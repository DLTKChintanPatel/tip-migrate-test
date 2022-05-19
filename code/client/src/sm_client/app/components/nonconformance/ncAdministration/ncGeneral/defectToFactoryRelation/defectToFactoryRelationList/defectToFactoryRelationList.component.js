'use strict';

import template from './defectToFactoryRelationList.html-modified.js';
import controller from './defectToFactoryRelationList.controller';

let defectToFactoryRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectToFactoryRelationListComponent;