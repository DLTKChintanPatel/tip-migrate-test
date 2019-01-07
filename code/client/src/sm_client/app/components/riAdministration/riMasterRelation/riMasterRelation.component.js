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