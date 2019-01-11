// LINT_TAG 2EAA670CE0F22CFA5D8DACE205E5767D5B710135D8AB0490020EDEE42EA22E1E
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