'use strict';
import template from './programToNotificationRelationQuery.html!text';
import controller from './programToNotificationRelationQuery.controller';

let programToNotificationRelationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programToNotificationRelationQueryComponent;
