'use strict';

import template from './programToProjectRelationQuery.html!text';
import controller from './programToProjectRelationQuery.controller';

let programToProjectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToProjectRelationQueryComponent;