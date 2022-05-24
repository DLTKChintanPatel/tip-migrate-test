'use strict';

import template from './operationCodeDefectRelation.html-modified.js';
import controller from './operationCodeDefectRelation.controller';

let operationCodeDefectRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationCodeDefectRelationComponent;
