// LINT_TAG 9C29BB507E180311478B5FE11881B19EBACC23B54E1CA9DECC1E3E8EFE0323F
'use strict';
import template from './tmTrainingType.html-modified.js';
import controller from './tmTrainingType.controller';

let tmTrainingTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingTypeComponent;