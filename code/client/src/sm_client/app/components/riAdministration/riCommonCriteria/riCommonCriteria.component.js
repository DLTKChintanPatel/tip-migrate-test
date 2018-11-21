// LINT_TAG CC6D4BE05902E74C233C466A09889242E63F26DBEAB866EFF4D62FB703864902
'use strict';
import template from './riCommonCriteria.html!text';
import controller from './riCommonCriteriaState.controller';

let riCommonCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaComponent;