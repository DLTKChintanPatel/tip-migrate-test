'use strict';

import template from './amToCaRelationReport.html-modified.js';
import controller from './amToCaRelationReport.controller';

let amToCaRelationReportComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default amToCaRelationReportComponent;