// LINT_TAG 2F3CE3D5EC01AECE26FDB062843CC5681E6B773ECCE803E3C368A35E59312811
'use strict';
import template from './snParamsValidation.html!text';
import controller from './snParamsValidation.controller';

let snParamsValidationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsValidationComponent;
