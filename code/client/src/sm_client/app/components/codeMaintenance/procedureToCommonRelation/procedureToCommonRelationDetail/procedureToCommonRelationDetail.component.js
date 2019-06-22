'use strict';
import template from './procedureToCommonRelationDetail.html!text';
import controller from './procedureToCommonRelationDetail.controller';

let procedureToCommonRelationDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureToCommonRelationDetailComponent;
