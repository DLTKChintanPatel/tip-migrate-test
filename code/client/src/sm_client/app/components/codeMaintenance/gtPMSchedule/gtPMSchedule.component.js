// LINT_TAG E8582C4BCC7F1BE443FBB54F09EC71F11769542EE8C2937468B326458FD5B111
'use strict';

import template from './gtPMSchedule.html-modified.js';
import controller from './gtPMSchedule.controller';

let gtPMScheduleComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default gtPMScheduleComponent;