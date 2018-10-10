// LINT_TAG 7CD3CC5AFBAE71AEE863F64A0EA3BE0DC1AA9AFD8DF07C6851C7B97B96AAE543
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