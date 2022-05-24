// LINT_TAG 9743A438246F8600A69A1BB6A31CBA4F59C28B636CAB859174CFEC988E9990FB
'use strict';

import template from './projectToProgramRelationQuery.html-modified.js';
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