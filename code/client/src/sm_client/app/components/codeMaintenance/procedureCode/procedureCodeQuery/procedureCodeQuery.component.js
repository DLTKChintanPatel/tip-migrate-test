// LINT_TAG B4C8A2035700C29752CDB5E1E97203A8E8463DDC82C9228BE97697F315DFC771
'use strict';
import template from './procedureCodeQuery.html-modified.js';
import controller from './procedureCodeQuery.controller';

let procedureCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureCodeQueryComponent;
