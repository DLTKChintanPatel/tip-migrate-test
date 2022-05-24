// LINT_TAG 9669E52DC75D2354F5F4B65F0704F1A135E3A7D5D1A51FCFEA96FCD6200A6317
'use strict';
import template from './defectLocationList.html-modified.js';
import controller from './defectLocationList.controller';

let defectLocationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationListComponent;
