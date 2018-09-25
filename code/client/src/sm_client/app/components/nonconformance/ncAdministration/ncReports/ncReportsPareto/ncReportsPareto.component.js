// LINT_TAG EA01E1FB8A56F035B9D3D0C9966BCF2E1A706B93C55327D7730A35EF5FBDA90D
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