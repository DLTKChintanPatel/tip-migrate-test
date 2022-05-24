'use strict';
import template from './ipCommonCriteriaDetail.html-modified.js';
import controller from './ipCommonCriteriaDetail.controller';

let ipCommonCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipCommonCriteriaDetailComponent;
