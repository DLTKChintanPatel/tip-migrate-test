// LINT_TAG C3545D439AEEB82F2D0A5DFB48AE3C7E4A708B2F2F0B208E92A58255478692A1
'use strict';
import template from './repairQuery.html-modified.js';
import controller from './repairQuery.controller';

let repairQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairQueryComponent;
