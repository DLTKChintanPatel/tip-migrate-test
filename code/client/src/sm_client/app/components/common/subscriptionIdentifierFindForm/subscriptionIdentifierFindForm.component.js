// LINT_TAG 48FF01AE5092C054A66BA4BA0DB998E398C0F38C5B3E9A60FF28D827260AF260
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