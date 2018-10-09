// LINT_TAG 40FD3328710C55EB65D6D0D8CFE47466940BD3D262012296AE3207EE7CD547FE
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