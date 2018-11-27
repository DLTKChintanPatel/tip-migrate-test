// LINT_TAG EE9934948465C3DE8E1501B40521A465985E314E5361406466E4870219D1BE00
'use strict';
import template from './ncDiscrepancy.html!text';
import controller from './ncDiscrepancy.controller';

let ncDiscrepancyComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncDiscrepancyComponent;