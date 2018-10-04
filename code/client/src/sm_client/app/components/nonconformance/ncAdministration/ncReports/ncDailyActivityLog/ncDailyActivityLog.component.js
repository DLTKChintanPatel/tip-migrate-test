// LINT_TAG 9503070A31BDAA7D41B1351C9CD29CA1369C1AF9867ED16C65ADE12B0BA075BE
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