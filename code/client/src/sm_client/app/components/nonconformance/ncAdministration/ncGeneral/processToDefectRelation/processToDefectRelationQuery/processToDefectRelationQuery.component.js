'use strict';

import template from './processToDefectRelationQuery.html!text';
import controller from './processToDefectRelationQuery.controller';

let processToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationQueryComponent;