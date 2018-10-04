// LINT_TAG BE2C4CFE2DAC60C14EB2ED9E1A7896F7705DB49D2B4D16784A4CEE528C5AB17D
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