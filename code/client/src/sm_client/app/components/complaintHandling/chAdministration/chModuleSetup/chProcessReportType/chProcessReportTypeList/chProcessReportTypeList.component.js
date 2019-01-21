// LINT_TAG B1F2291AD0950C322C423F2A6940BF240B9DEB95A398F0FA65C04D2E8E0AE3C0
'use strict';
import template from './chProcessReportTypeList.html!text';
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