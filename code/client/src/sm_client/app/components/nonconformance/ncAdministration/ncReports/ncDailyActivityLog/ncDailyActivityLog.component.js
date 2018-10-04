// LINT_TAG E5B7F1B13634E135162AD6E8D2E73766AB48207E3B1D39D95FF6AA14B7FC2604
'use strict';

import template from './ncDailyActivityLog.html!text';
import controller from './ncDailyActivityLog.controller';

let ncDailyActivityLogComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncDailyActivityLogComponent;