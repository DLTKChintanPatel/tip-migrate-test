// LINT_TAG 5A4273DCD96C2EDD2BC14DE3350402BB9E43444100D65D44DD0AC5C2B26D46B2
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
