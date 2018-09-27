// LINT_TAG 190C95483ADEB8868298F4D398A17DEDFF4794E59C691549F3CA1C1D9EB48D9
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