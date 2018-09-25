// LINT_TAG 545B6F1580CC47C77B6258131D76280DEA8AE612E453F988441279A3722D582B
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