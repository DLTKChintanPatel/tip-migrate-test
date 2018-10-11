// LINT_TAG 813FC2B30C99381A2C09B65DEF561DDDFE415332088E244DB7EE9D5DD965CC21
'use strict';
import template from './customerMasterQuery.html!text';
import controller from './customerMasterQuery.controller';

let customerMasterQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterQueryComponent;
