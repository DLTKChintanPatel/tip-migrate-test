// LINT_TAG 97EDAFE12EF4DFD2A32942A0E90C8B2D06645DB6FDED11CE20BFCF034DF93BDE
'use strict';
import template from './riMasterRelation.html!text';
import controller from './riMasterRelationState.controller';

let riMasterRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationComponent;