// LINT_TAG 79F493A78A728A30AA7FCEDB1BC257F1F4C837D4270E64A20972E0F4E58F9D14
'use strict';
import template from './snProcReportTypeList.html-modified.js';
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
