// LINT_TAG 8ACEBCE08754447C0CEAA3B16BA834E5D79E7227232DD3A0176A345262F79CB3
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