// LINT_TAG 8F782B4265AB41C07A876DE76A1BE9D20B3990F51015FAA601337584D4A2F0AA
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