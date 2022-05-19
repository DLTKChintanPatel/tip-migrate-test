// LINT_TAG A65380F33AAE632988BC51BCFE59BDA1BD0150D60CC71D3500BB50397A2F784D
'use strict';

import template from './caReportsPareto.html-modified.js';
import controller from './caReportsPareto.controller';

let caReportsParetoComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default caReportsParetoComponent;
