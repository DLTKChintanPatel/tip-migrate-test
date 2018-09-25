// LINT_TAG 52AAF85D24F4F7BC4D83A97EF93DCC5F6DB9F261196981AFEE979EC381CE5F1D
'use strict';

import template from './ncProcessReportTypeBody.html!text';
import controller from './ncProcessReportTypeBody.controller';

let ncProcessReportTypeBodyComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeBodyComponent;