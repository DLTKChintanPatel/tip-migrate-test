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