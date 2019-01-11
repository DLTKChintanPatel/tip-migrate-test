// LINT_TAG 696DC4FAEA97EE2D02D59D4797F0C4B9126C6916CAB1BADE005D82D72C5C03D4
'use strict';
import template from './ipDefaultCriteria.html!text';
import controller from './ipDefaultCriteriaState.controller';

let ipDefaultCriteriaComponent = function () {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipDefaultCriteriaComponent;