// LINT_TAG A11D15E8AB997EB7D84BE7AF37FCDE3D5EFB5C6F9E8C0F6015D841C649F337A7
'use strict';
import template from './riPriorityByPartNumberQuery.html-modified.js';
import controller from './riPriorityByPartNumberQuery.controller';

let riPriorityByPartNumberQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPartNumberQueryComponent;
