// LINT_TAG 965163547DFC02572131BF7C32EE2044E6108FF4908A69C5942DCA3A1E5A65B4
'use strict';

import template from './caTaskPlanTemplateList.html-modified.js';
import controller from './caTaskPlanTemplateList.controller';

let caTaskPlanTemplateListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default caTaskPlanTemplateListComponent;
