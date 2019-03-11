// LINT_TAG A555397C1FF107FF946A2921911DE271C05E1C96576624FC56F4912408E11ECD
'use strict';
import template from './snProcReportTypeList.html!text';
import controller from './snProcReportTypeList.controller';

let snProcReportTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snProcReportTypeListComponent;
