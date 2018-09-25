// LINT_TAG 3A489B1D72F0A998510CFCBDC71BE275AA0C0ED829036F04DC0788F50DF40FC7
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