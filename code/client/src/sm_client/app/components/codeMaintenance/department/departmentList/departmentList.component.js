// LINT_TAG 8CAD359FE5FC4B62B3A5C90A837D998341C05574F4EB4E0BF9819AF782A2D6C6
'use strict';
import template from './departmentList.html!text';
import controller from './departmentList.controller';

let departmentListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default departmentListComponent;
