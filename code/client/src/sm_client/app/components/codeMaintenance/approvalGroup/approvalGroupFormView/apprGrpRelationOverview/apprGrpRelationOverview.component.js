// LINT_TAG 2571A7ABECF0B3F6711B3D108E8860985085A10A2F2D5E73F4AAC7B357DF4359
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
