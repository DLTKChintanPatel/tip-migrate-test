'use strict';
import template from './riMasterRelationQuery.html!text';
import controller from './riMasterRelationQuery.controller';

let riMasterRelationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationQueryComponent;
