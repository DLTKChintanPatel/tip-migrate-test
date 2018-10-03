// LINT_TAG E6896F571B67937EB0A69B5B567EAA060AB127CFA00DEBF8A76067A669FF6FB2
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