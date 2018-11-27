// LINT_TAG 29EB63444DE1815DB862C7CE25DC809ADB9B6003EF03F8A0EC1FC23FAB94B100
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