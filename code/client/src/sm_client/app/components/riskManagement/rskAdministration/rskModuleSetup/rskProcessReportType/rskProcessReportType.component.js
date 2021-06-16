// LINT_TAG 34AF946DA549172912B843CC254BBABF504DBA93B78A65446F20BB8C5FB36A65
'use strict';
import template from './rskProcessReportType.html!text';
import controller from './rskProcessReportTypeState.controller';

let rskProcessReportTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskProcessReportTypeComponent;