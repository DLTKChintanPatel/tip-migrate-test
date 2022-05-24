// LINT_TAG A79569EBA37F4E830D643D20CEA30B60694502EFEB0A00B97F2AD9826A1E35E2
'use strict';
import template from './chGeneralCodeUsage.html-modified.js';
import controller from './chGeneralCodeUsage.controller';

let chGeneralCodeUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chGeneralCodeUsageComponent;