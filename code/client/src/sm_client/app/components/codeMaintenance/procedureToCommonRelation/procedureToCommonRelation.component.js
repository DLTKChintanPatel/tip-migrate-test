'use strict';
import template from './procedureToCommonRelation.html!text';
import controller from './procedureToCommonRelationState.controller';

let procedureToCommonRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureToCommonRelationComponent;
