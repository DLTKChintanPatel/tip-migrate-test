// LINT_TAG 3CBF06E1AC4A92495FD9FAD53A4F62AC25C2815C7C4460F325D0979365A554A0
'use strict';
import template from './amSpecificCriteriaQuery.html!text';
import controller from './amSpecificCriteriaQuery.controller';

let amSpecificCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaQueryComponent;
