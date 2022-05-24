// LINT_TAG 9701B409ECA3209A7F7AA6A2445FA2B9D942F3CA2E7DCF4AE57D33B9379609C8
'use strict';

import template from './defectLocationToDefectRelationList.html-modified.js';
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