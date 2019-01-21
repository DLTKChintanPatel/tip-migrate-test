// LINT_TAG 6B1428D26A325B5E0353CD8449D64B6B3F67C7DA876DBCC71CA8418888B86F4C
'use strict';
import template from './classSchedulingQuery.html!text';
import controller from './classSchedulingQuery.controller';

let classSchedulingQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default classSchedulingQueryComponent;
