// LINT_TAG DD9075B889E178D19406B01E3C2623697B58374244F665B2E0CDD63934B18197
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