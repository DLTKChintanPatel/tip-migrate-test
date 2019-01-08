// LINT_TAG FF1889FCF9C965D9D4A53F5C38A3397D6B10A562400806CA4F141FD93C318354
'use strict';
import template from './tmTrainingTypeList.html!text';
import controller from './tmTrainingTypeList.controller';

let tmTrainingTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingTypeListComponent;

