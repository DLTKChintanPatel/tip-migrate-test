// LINT_TAG 7F3B3C3F0279A0C51335A746402B7ACBBED0EE7AC86CA99B3CC0A68B070E8BD1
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