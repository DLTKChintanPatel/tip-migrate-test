// LINT_TAG C3CE3057D55AFEEA3E8F1370AE339D9A5BB7DF7277108EC9EE3156C54919CC78
'use strict';

import template from './ncDailyActivityLog.html-modified.js';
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