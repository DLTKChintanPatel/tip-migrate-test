// LINT_TAG 7FF69C3133A6987BCD24DE5FAADFEA6DF2B0F13F5985FCBD668B7D3C5414822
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
