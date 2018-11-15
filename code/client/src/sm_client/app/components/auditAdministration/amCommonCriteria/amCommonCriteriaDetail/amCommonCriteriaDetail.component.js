// LINT_TAG D2245259CEF5C36C18EA804DF47541C933E33F132F9F084A765BCD8C42400524
'use strict';
import template from './amCommonCriteriaDetail.html!text';
import controller from './amCommonCriteriaDetail.controller';

let amCommonCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaDetailComponent;
