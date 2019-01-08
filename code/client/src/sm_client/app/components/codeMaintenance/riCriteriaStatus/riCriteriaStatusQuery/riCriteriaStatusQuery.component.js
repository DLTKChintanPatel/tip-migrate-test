// LINT_TAG F8099316FA8B96F99F9CFEFF06DE2A6C1086A8ADC93BDEA5F3EA10923D708ED1
'use strict';
import template from './riCriteriaStatusQuery.html!text';
import controller from './riCriteriaStatusQuery.controller';

let riCriteriaStatusQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaStatusQueryComponent;
