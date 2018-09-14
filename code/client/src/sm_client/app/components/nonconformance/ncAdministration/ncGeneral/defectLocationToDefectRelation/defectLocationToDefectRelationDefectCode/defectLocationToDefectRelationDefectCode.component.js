// LINT_TAG AE8CB6C51A9E66F5EF524DBA034D54C57E3CA109EC2C4B4281F9C7778DD6D72F
'use strict';

import template from './defectLocationToDefectRelationDefectCode.html!text';
import controller from './defectLocationToDefectRelationDefectCode.controller';

let defectLocationToDefectRelationDefectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectLocationToDefectRelationDefectCodeComponent;