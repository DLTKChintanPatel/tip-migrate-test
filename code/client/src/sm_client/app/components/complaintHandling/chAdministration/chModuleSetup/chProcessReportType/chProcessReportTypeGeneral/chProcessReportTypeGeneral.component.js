// LINT_TAG 75D91BB8856608B9E20DD50528329D7682677B0E95CE22E293912155A6220577
'use strict';
import template from './chProcessReportTypeGeneral.html-modified.js';
import controller from './chProcessReportTypeGeneral.controller';

let chProcessReportTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeGeneralComponent;