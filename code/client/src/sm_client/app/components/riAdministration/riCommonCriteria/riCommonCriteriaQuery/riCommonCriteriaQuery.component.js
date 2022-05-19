// LINT_TAG D13ECBF75E0E52584412051F4CB2F9CB0F70B38FA8F1C9641D0F9535465ECEA7
'use strict';
import template from './riCommonCriteriaQuery.html-modified.js';
import controller from './riCommonCriteriaQuery.controller';

let riCommonCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaQueryComponent;
