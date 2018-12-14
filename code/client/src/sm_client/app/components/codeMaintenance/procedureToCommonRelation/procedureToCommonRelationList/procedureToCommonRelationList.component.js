'use strict';
import template from './procedureToCommonRelationList.html!text';
import controller from './procedureToCommonRelationList.controller';

let procedureToCommonRelationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureToCommonRelationListComponent;
