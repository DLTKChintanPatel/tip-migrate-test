'use strict';

import template from './operationToCommonRelation.html!text';
import controller from './operationToCommonRelationState.controller';

let operationToCommonRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationToCommonRelationComponent;