// LINT_TAG E1DB06D8F8311EAA48EBA6C699859B8E5CCD08A2CC1610A9CE95E3815F2B6E56
'use strict';
import template from './itemMasterRelatedSegments.html-modified.js';
import controller from './itemMasterRelatedSegments.controller';

let itemMasterRelatedSegmentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterRelatedSegmentsComponent;
