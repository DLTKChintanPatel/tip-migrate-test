// LINT_TAG 4AC101DA4F87ADAF1E9202FED4B9E2B0F76085C09949AA9D4629E9B16E624E2F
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