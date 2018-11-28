// LINT_TAG 9B63AC45602ADF4DBA7A820F90F9B08A8E88DD3992719E3F1DB58B3154E4C366
'use strict';

import template from './ncTypeSetupHistory.html!text';
import controller from './ncTypeSetupHistory.controller';

let ncTypeSetupHistoryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupHistoryComponent;