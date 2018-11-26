// LINT_TAG 3D09BAF78A5E69B02D663C24CFD2B8D7EFDD30AC78C020B9CFCEC537EF94348D
'use strict';
import template from './riPriorityByProjectQuery.html!text';
import controller from './riPriorityByProjectQuery.controller';

let riPriorityByProjectQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByProjectQueryComponent;
