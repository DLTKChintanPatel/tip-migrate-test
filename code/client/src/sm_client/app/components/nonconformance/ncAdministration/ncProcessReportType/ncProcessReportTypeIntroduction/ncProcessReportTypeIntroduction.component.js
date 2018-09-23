// LINT_TAG C9CB563C0D0F9297184F4AB2CE8D5F63D9EE30473CFE9278A7F1C5B609A60227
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