// LINT_TAG 859122F5A866F26F93AC8689B8A8A004DFAE7CF9D635983493A955159B9E79CC
'use strict';
import template from './snProcReportTypeGeneral.html!text';
import controller from './snProcReportTypeGeneral.controller';

let snProcReportTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snProcReportTypeGeneralComponent;
