// LINT_TAG 79A888DF103FC57702106F1815042A3934180B28B348BA6CBA71285BC061FADB
'use strict';
import template from './subscriptionIdentifierFindForm.html!text';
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