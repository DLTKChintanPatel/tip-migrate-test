// LINT_TAG B951FB2A0ED43A158B1885D3E53120C6EDB81F8E443C5BB58DF3DFDFA86E71C8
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
