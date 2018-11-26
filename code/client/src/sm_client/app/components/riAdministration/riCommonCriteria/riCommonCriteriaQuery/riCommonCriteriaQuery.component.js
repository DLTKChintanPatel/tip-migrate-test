// LINT_TAG C6AE7B4CB39050E1D1B1388CCB2F0C1A80BB9097711D87255A8BB646B3AA3349
'use strict';
import template from './riCommonCriteriaQuery.html!text';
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
