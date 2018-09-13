// LINT_TAG C7A43E4F828B3F6D2F2A5F94743895E684155A3736271285C0651BB6F6BC02F4
'use strict';
import template from './causeCodeQuery.html!text';
import controller from './causeCodeQuery.controller';

let causeCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeQueryComponent;
