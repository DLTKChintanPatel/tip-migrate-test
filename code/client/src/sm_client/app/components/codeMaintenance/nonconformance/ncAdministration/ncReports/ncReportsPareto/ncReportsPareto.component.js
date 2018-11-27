// LINT_TAG B82A9BCBCA0D548A270FE97C8EA8FDADE3E36C9B09391EFFFD89E0F853D99F44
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