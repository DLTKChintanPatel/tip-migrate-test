// LINT_TAG D186E7B212D5997EC592519B33B4DC097C7C57C1273D0273079C8EF940BB4D71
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