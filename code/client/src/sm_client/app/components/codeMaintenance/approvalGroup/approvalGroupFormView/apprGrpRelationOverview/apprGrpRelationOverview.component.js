// LINT_TAG FFDE8BAEFA4F92CF28DCB68574C2967046BE85129E37CCB3797BFBE8157BEFEB
'use strict';
import template from './apprGrpRelationOverview.html-modified.js';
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
