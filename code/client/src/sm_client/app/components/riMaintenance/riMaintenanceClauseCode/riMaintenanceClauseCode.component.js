// LINT_TAG 7F725C54804E09B36FEC04AFB214F8E92AB830B292934D2A18D820FC8535D01A
'use strict';

import template from './commodityCodeClauseCodeRelation.html!text';
import controller from './riMaintenanceClauseCode.controller';

let commodityCodeClauseCodeRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeClauseCodeRelationComponent;
