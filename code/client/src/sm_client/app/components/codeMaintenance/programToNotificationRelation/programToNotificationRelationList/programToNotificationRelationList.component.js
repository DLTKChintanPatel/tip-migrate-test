'use strict';
import template from './programToNotificationRelationList.html!text';
import controller from './programToNotificationRelationList.controller';

let programToNotificationRelationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programToNotificationRelationListComponent;
