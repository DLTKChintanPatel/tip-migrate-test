// LINT_TAG 524A0301C73774EAA2150B4738465EDBCF2653394ECEBF69791C4FD019AABE97
'use strict';
import template from './apprGrpRelationOverview.html!text';
import controller from './apprGrpRelationOverview.controller';

let apprGrpRelationOverviewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default apprGrpRelationOverviewComponent;
