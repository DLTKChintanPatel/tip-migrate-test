// LINT_TAG 486E371A22347E9A79C7B4A075FCB7E38F3C7B1E022E7CC3AF6D6FC1C95BEE04
'use strict';

import template from './defectLocationToDefectRelationQuery.html-modified.js';
import controller from './defectLocationToDefectRelationQuery.controller';

let defectLocationToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectLocationToDefectRelationQueryComponent;