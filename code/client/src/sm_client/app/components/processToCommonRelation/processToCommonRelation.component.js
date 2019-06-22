'use strict';

import template from './processToCommonRelation.html!text';
import controller from './processToCommonRelationState.controller';

let processToCommonRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processToCommonRelationComponent;