// LINT_TAG 2C25A2E27AFBC7474F665C7090B49F1D86A61BB60A4CFE4EEAE5600FEB2A7B17
'use strict';

import template from './ncReportsPareto.html-modified.js';
import controller from './ncReportsPareto.controller';

let ncReportsParetoComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncReportsParetoComponent;