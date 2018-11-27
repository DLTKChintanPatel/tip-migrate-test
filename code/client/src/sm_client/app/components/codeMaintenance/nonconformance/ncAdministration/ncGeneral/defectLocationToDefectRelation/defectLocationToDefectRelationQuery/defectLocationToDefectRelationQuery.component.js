// LINT_TAG BF07629FE19B6DAE8F57A18995E5BF5759077C4E70DFB55757600F02B5E83C89
'use strict';

import template from './defectLocationToDefectRelationQuery.html!text';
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