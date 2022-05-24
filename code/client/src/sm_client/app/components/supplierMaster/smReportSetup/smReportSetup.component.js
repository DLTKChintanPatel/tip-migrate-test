'use strict';
import template from './smReportSetup.html-modified.js';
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
