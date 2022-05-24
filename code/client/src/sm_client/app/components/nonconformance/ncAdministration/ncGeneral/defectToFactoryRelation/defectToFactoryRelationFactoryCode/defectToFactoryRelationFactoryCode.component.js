'use strict';

import template from './defectToFactoryRelationFactoryCode.html-modified.js';
import controller from './defectToFactoryRelationFactoryCode.controller';

let defectToFactoryRelationFactoryCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectToFactoryRelationFactoryCodeComponent;