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
