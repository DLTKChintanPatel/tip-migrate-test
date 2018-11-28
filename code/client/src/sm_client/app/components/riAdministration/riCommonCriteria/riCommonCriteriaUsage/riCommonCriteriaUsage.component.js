// LINT_TAG 2B57873862BE36146F86E02BA8321D75E17634787DE2F9DFA760DBBAF3003648
'use strict';
import template from './riCommonCriteriaUsage.html!text';
import controller from './riCommonCriteriaUsage.controller';

let riCommonCriteriaUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaUsageComponent;
