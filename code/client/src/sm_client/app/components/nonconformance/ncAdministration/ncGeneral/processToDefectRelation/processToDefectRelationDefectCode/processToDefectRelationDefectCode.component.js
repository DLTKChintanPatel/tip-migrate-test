// LINT_TAG 5F69403994524E1ABC21E30FDE440467E2675937D0BAC58F01334271015B184F
'use strict';

import template from './processToDefectRelationDefectCode.html!text';
import controller from './processToDefectRelationDefectCode.controller';

let processToDefectRelationDefectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationDefectCodeComponent;