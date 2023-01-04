// LINT_TAG 1057D30AAE962F1F8462DDBDF247AF468C6E253B01FDA70D7004D33A70D1B329
'use strict';
import template from './subscriptionIdentifierFindForm.html-modified.js';
import controller from './subscriptionIdentifierFindForm.controller';

let subscriptionIdentifierFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default subscriptionIdentifierFindFormComponent;