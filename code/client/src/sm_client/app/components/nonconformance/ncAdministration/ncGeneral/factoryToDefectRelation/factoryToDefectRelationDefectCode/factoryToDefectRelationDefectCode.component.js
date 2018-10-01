// LINT_TAG 31AF34F88DDFD9D3D6A9C6DC64D6AE03B3E78DE075246EAFCE92B1BAD652F9E5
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