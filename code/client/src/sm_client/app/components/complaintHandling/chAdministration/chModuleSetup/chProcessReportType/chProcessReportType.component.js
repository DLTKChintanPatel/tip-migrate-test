// LINT_TAG B5FABFC867213722E1EFAB9581DE02F2CCC348E861C84629DA7F102312290D4C
'use strict';
import template from './chProcessReportType.html-modified.js';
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