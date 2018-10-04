// LINT_TAG EADDF2659051F2373CFF70E673A93EC2CB034769EE65A90B5932EF5BD061D6AB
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