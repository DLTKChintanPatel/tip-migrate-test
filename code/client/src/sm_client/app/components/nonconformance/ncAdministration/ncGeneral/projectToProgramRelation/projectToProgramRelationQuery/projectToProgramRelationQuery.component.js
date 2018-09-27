// LINT_TAG 5CA459BA9E5EF167241EE2C4F6B682401635738B9C6BC42256A6FA3B5B979260
'use strict';

import template from './projectToProgramRelationQuery.html!text';
import controller from './projectToProgramRelationQuery.controller';

let projectToProgramRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToProgramRelationQueryComponent;