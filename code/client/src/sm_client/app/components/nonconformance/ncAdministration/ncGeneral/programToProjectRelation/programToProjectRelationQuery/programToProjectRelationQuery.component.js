// LINT_TAG 38A787DF5666FE9570615DD3AD5A70AEEA8F216DACF698D644EC2D023B6C4A81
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