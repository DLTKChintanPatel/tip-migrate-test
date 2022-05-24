'use strict';
import template from './ipCommonCriteriaList.html-modified.js';
import controller from './ipCommonCriteriaList.controller';

let ipCommonCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipCommonCriteriaListComponent;
