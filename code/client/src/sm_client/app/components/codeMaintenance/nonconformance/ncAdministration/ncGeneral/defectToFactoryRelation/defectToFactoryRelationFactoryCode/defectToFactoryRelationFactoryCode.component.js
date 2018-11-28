// LINT_TAG 9A5F64AFB457484A29C531F5FD3F0B99973C828A69271A7EEC28E812CCB2207A
'use strict';

import template from './defectToFactoryRelationFactoryCode.html!text';
import controller from './defectToFactoryRelationFactoryCode.controller';

let defectToFactoryRelationFactoryCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectToFactoryRelationFactoryCodeComponent;