// LINT_TAG 6467C11595B54482B7A85F886DB8A5F972589EAB3612FFABA55139281B55D19F
'use strict';

import template from './ncProcessReportTypeList.html!text';
import controller from './ncProcessReportTypeList.controller';

let ncProcessReportTypeListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeListComponent;