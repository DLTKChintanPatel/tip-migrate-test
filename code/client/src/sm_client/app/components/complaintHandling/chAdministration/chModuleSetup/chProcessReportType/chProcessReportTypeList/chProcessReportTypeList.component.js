// LINT_TAG BA5A37D69EADA7226E8B2588EC7F2207D5537FA31ACCCA4B1DF226780CDFEF6D
'use strict';
import template from './chProcessReportTypeList.html-modified.js';
import controller from './chProcessReportTypeList.controller';

let chProcessReportTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeListComponent;