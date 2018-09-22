// LINT_TAG 3A3270E9663748A77AA0D557B1BD0C0C18400EF9310071E992CDE0672F3DF012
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