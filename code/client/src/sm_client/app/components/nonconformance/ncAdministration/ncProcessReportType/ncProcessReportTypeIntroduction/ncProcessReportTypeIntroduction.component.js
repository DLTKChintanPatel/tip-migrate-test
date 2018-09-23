// LINT_TAG 2F53ED03E89B6C2D62C4E90B64DE091531EF025E3AFCFAB7B1D49BF2AA9A506A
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