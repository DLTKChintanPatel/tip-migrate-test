// LINT_TAG F4EE7C6C76F03F1C9A6FD31747366B4103FD22E839073E920B7FDEFE33FA70FB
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