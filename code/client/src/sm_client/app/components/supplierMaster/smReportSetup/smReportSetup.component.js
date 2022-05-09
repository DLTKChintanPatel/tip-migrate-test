'use strict';
import template from './smReportSetup.html';
import controller from './smReportSetup.controller';

let smReportSetupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smReportSetupComponent;
