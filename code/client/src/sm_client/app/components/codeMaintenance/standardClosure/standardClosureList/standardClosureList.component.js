// LINT_TAG A8974ADBB32ECAEBD8DBBBF132000353206FE8BDE61DA03A2557D44F7ADBA686
'use strict';
import template from './standardClosureList.html!text';
import controller from './standardClosureList.controller';

let standardClosureListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureListComponent;
