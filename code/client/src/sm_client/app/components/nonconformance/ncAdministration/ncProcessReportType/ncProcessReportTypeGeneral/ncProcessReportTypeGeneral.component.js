// LINT_TAG 22B5C0E304BE45E4DDA072DE85272B40DF4630067ED30E6B2AF9E121DCAF2191
'use strict';

import template from './ncProcessReportTypeGeneral.html!text';
import controller from './ncProcessReportTypeGeneral.controller';

let ncProcessReportTypeGeneralComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeGeneralComponent;