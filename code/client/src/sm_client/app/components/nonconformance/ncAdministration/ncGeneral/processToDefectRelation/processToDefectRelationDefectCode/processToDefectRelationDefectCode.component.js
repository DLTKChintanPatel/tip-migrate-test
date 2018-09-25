// LINT_TAG 838BFB45AECB552F05750D6DE313DED8136EF1878D0318C45F146F2F2162CFC7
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