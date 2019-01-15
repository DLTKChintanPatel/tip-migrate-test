'use strict';
import template from './riMasterRelationSkipLot.html!text';
import controller from './riMasterRelationSkipLot.controller';

let riMasterRelationSkipLotComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationSkipLotComponent;
