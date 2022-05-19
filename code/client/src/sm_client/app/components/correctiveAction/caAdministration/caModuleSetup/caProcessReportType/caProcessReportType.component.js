// LINT_TAG 34AF946DA549172912B843CC254BBABF504DBA93B78A65446F20BB8C5FB36A65
'use strict';
import template from './caProcessReportType.html-modified.js';
import controller from './caProcessReportTypeState.controller';

let caProcessReportTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caProcessReportTypeComponent;