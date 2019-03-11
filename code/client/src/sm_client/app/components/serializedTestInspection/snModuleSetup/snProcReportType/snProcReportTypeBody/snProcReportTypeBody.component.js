// LINT_TAG 7A793675DF708EEF9F9E4B5468E574D57132B51AE0CC07B9050E05B89AE93115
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
