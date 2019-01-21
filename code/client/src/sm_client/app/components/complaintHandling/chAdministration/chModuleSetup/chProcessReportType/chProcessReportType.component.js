// LINT_TAG D78B4EE6A3AACB57D5885ED2DB99366943983A0DB239D386938ED46D1B6277DD
'use strict';
import template from './chProcessReportType.html!text';
import controller from './chProcessReportTypeState.controller';

let chProcessReportTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeComponent;