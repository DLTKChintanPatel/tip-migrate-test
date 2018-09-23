// LINT_TAG 9FE96662F7AB206C53EEF8F35202AD23F5FFDC69455EF980F1B90DC1F7823946
'use strict';

import template from './factoryToDefectRelationDefectCode.html!text';
import controller from './factoryToDefectRelationDefectCode.controller';

let factoryToDefectRelationDefectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationDefectCodeComponent;