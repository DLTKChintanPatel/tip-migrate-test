// LINT_TAG 3CC4D4ABDA0313D6F1A2891DBD39EDFF6A2DE57CCB8647BF1B46AC68D31E8B97
'use strict';

import template from './ncProcessReportTypeIntroduction.html!text';
import controller from './ncProcessReportTypeIntroduction.controller';

let ncProcessReportTypeIntroductionComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeIntroductionComponent;