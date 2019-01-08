// LINT_TAG 54D44D8E9EC893A9D40C3D58AF00E20CCCEB6D8065D2F119F7F61EF72B535AA9
'use strict';
import template from './criteriaClassification.html!text';
import controller from './criteriaClassificationState.controller';

let criteriaClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaClassificationComponent;