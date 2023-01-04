// LINT_TAG 478BB8E8F8B0A6179592B7682605AB710B3BCBDB9185238C6524B2063F08CD7A
'use strict';
import template from './deptToApprRelation.html-modified.js';
import controller from './deptToApprRelationState.controller';

let deptToApprRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default deptToApprRelationComponent;