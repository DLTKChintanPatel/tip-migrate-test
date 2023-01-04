// LINT_TAG 155274C7836AFB941ABDE951C426C127E7E165875ACFEBC9627E4D123423088D
'use strict';
import template from './riPriorityByProject.html-modified.js';
import controller from './riPriorityByProjectState.controller';

let riPriorityByProjectComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByProjectComponent;