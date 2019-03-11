// LINT_TAG 8E2B25F06E46C402292AB199BB56636C174BCD319185532C8D2B98AC86F23147
'use strict';
import template from './snProcReportTypeBody.html!text';
import controller from './snProcReportTypeBody.controller';

let snProcReportTypeBodyComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snProcReportTypeBodyComponent;
