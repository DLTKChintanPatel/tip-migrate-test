// LINT_TAG 64A10482B9A42B082B151590942F420047ACAF918E4A71A2150AF4716FBEFFE1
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
