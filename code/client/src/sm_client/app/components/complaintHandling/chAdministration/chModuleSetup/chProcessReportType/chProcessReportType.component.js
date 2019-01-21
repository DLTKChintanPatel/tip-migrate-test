// LINT_TAG E58FC1D9872213898312488BC05BF1F4AE63048526044723CFA638F782CBD880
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