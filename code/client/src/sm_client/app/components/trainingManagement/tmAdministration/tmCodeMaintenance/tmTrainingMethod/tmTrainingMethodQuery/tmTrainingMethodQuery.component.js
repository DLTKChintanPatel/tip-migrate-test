// LINT_TAG 8BA9F2FF61A48002453EF0F22B011FAB612870629D87DC5CF9FB8B76E92E7D6
'use strict';
import template from './tmTrainingMethodQuery.html!text';
import controller from './tmTrainingMethodQuery.controller';

let tmTrainingMethodQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodQueryComponent;
