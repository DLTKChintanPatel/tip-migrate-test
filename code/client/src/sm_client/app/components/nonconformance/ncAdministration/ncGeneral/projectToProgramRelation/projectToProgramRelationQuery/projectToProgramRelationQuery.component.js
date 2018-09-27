// LINT_TAG 1EA84BF6F9533A1DA3D930BE4FB65BD221AEC3846811361A14EA61210822CB80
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