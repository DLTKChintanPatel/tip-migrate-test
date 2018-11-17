// LINT_TAG 1048D99D6A2930456846DD653046E0DF1029961D7BE26342366A1117B24A79C
'use strict';

import template from './caReportsPareto.html!text';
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
