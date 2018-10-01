// LINT_TAG D0CCF14717FD6AAC48617DF2B100BBB36A3F1333D89DBC7EA1A361437959F78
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