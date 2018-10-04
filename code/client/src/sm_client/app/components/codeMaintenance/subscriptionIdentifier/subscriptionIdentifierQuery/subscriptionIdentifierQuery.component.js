// LINT_TAG C153769C8EA1073E0ED59DEEA5EDA3DF712B6541F494300770F6A705E052651D
'use strict';
import template from './subscriptionIdentifierQuery.html!text';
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
