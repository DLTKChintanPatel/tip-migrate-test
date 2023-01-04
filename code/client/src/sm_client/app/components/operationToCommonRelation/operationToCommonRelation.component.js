'use strict';

import template from './operationToCommonRelation.html-modified.js';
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