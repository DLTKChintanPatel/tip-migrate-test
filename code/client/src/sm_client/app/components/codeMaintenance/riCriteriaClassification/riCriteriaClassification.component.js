// LINT_TAG 9E246701741EA3ECB98BCD5E92491942EA9BDA3EBE9E8C510F220A6ABC0A809E
'use strict';
import template from './riCriteriaClassification.html!text';
import controller from './riCriteriaClassificationState.controller';

let riCriteriaClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaClassificationComponent;