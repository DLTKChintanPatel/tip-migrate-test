// LINT_TAG B43E82E6AC80CA1C205C9ACA5BE1F0B1E5552B94E2135CCE0029C9CF6CA08D18
'use strict';
import template from './subscriptionIdentifierList.html!text';
import controller from './subscriptionIdentifierList.controller';

let subscriptionIdentifierListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default subscriptionIdentifierListComponent;
