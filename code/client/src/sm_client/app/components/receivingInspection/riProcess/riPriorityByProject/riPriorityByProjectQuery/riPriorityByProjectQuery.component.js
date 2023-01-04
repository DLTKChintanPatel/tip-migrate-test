// LINT_TAG 51796A1365D8277716BB462B5E2BBAF4A76CAC73970BC95DCA54B67731B0E0A9
'use strict';
import template from './riPriorityByProjectQuery.html-modified.js';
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
