// LINT_TAG 6320B6727E614FC1A28A08BDA14E8F7C17F224DF21E9EA45EEA8E7090ACE3CCA
'use strict';
import template from './chTypeRelProcessReportType.html-modified.js';
import controller from './chTypeRelProcessReportType.controller';

let chTypeRelProcessReportTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeRelProcessReportTypeComponent;