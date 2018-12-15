'use strict';
import template from './programToNotificationRelation.html!text';
import controller from './programToNotificationRelationState.controller';

let programToNotificationRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programToNotificationRelationComponent;
