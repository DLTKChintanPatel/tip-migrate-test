// LINT_TAG 235FD41DD9DEE22F101E23C7CA1087B17BB4D06395321396270277948102C375
'use strict';
import template from './receivingInspectionCriteria.html-modified.js';
import controller from './receivingInspectionCriteria.controller';

let receivingInspectionCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default receivingInspectionCriteriaComponent;
