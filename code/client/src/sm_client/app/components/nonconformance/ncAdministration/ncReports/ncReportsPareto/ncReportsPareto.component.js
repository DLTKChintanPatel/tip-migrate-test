// LINT_TAG C0BF035911D1AAAEF3F55409F1806F8C1558B1E53C94AD8972E2AC439C0A14AF
'use strict';

import template from './ncReportsPareto.html!text';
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