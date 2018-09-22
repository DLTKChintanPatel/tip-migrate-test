// LINT_TAG 2CEA7943AE80758071F1C6F1AD5203C8E9B214D8C746354E8AE5F7D651383A11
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