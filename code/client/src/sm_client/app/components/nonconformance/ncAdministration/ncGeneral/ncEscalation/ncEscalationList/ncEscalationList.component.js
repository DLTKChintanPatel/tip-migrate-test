// LINT_TAG D987630B3FC1DD7CF3715ABE96CF4DB2462A6D2D5D276A2B277444F9A77AEE28
'use strict';

import template from './ncEscalationList.html!text';
import controller from './ncEscalationList.controller';

let ncEscalationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncEscalationListComponent;