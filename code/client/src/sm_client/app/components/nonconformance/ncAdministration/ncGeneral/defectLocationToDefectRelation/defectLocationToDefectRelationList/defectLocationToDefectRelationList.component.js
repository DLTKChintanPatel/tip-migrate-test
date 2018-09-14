// LINT_TAG CBB5F2313C4BAEB41AE90B1E48A39FFD80EEE244D8D296B11F2636F7B45254C6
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