// LINT_TAG DAAB6D3F5158840D55630114735DB4A8A20AAED5085B034A0D07F1AD6954A5A1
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