// LINT_TAG C9FDCCC4F1FEFC425FAB261D0B4F4244C75D39AC4C00FF39E63F4EE5CCC12F76
'use strict';
import template from './riMasterRelationList.html!text';
import controller from './riMasterRelationList.controller';

let riMasterRelationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationListComponent;
