// LINT_TAG 2B32A9F82EC828B59D7A3A76914B2AFBDD2B9B0069E239A7CCEB4E5C97D57BBD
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