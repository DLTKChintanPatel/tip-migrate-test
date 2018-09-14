// LINT_TAG D47CAC32F0AA155C1628CC1F7B4FED88C7F4AA2D98B09700AF1A61E2FE438700
'use strict';
import template from './correctiveActionCodeQuery.html!text';
import controller from './correctiveActionCodeQuery.controller';

let correctiveActionCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeQueryComponent;
