// LINT_TAG 11FB7CE6A6303883C3571B6142410F33F9A74AA6A07286C8D2326820DF4912DD
'use strict';
import template from './chProcessReportTypeGeneral.html!text';
import controller from './chProcessReportTypeGeneral.controller';

let chProcessReportTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeGeneralComponent;