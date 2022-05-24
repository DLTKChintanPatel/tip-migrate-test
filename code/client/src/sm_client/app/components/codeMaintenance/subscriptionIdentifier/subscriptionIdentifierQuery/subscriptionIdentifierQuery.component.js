// LINT_TAG 7019FE4D455CEAA9E130198C953E1C375632D590EE7B23F8CE799B8EA6D8A961
'use strict';
import template from './subscriptionIdentifierQuery.html-modified.js';
import controller from './subscriptionIdentifierQuery.controller';

let subscriptionIdentifierQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default subscriptionIdentifierQueryComponent;
