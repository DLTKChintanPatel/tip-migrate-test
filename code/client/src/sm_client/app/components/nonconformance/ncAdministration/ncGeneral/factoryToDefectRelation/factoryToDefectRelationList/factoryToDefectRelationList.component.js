// LINT_TAG 72F4729EAAE6D6C02FAA37DAE1C1CC123BBAB7AE21A2EA30450360CF36C553AA
'use strict';

import template from './factoryToDefectRelationList.html!text';
import controller from './factoryToDefectRelationList.controller';

let factoryToDefectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationListComponent;