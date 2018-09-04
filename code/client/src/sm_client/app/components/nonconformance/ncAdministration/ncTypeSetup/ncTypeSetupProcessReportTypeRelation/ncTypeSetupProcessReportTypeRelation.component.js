'use strict';

import template from './ncTypeSetupProcessReportTypeRelation.html!text';
import controller from './ncTypeSetupProcessReportTypeRelation.controller';

let ncTypeSetupProcessReportTypeRelationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupProcessReportTypeRelationComponent;