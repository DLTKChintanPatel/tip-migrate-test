// LINT_TAG B0D050E9055CFF09FE2D904E78113DC87731122472F97FD55C2B2E41BDF1259B
'use strict';
import template from './defectLocation.html-modified.js';
import controller from './defectLocation.controller';

let defectLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationComponent;