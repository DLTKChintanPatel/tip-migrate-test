// LINT_TAG 949F1E29632316C6958ABD0CE324CACC2BC3F7E979F9CAE31893DAB28DF534BE
'use strict';

import template from './dmTaskPlanTemplateQuery.html-modified.js';
import controller from './dmTaskPlanTemplateQuery.controller';

let dmTaskPlanTemplateQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTaskPlanTemplateQueryComponent;