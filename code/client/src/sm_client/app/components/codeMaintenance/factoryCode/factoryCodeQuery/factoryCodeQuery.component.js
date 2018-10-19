// LINT_TAG AAC6321CF46CB133572DB62C8B2A2E5400A5C2F19E4BF4CE81F5047AF4C4F1B
'use strict';
import template from './factoryCodeQuery.html!text';
import controller from './factoryCodeQuery.controller';

let factoryCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeQueryComponent;
