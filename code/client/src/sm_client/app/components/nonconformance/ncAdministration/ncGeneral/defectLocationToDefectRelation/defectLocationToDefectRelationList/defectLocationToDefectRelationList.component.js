// LINT_TAG 1B61476745CBCEC6F25B435278D33358CA264ED2229A96A67F644A2924934EED
'use strict';

import template from './defectLocationToDefectRelationList.html!text';
import controller from './defectLocationToDefectRelationList.controller';

let defectLocationToDefectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectLocationToDefectRelationListComponent;