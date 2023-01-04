'use strict';
import template from './programToNotificationRelationDetail.html-modified.js';
import controller from './programToNotificationRelationDetail.controller';

let programToNotificationRelationDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programToNotificationRelationDetailComponent;
