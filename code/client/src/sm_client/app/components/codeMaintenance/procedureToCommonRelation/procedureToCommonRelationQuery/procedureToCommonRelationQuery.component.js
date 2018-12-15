'use strict';
import template from './procedureToCommonRelationQuery.html!text';
import controller from './procedureToCommonRelationQuery.controller';

let procedureToCommonRelationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureToCommonRelationQueryComponent;
