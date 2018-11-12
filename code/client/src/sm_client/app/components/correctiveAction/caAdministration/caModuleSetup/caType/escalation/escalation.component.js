// LINT_TAG 7BA1B79E351FE3F5DF756BB20FB731DA5615CCA5DE3A5295D49E09FB0F9A4EB5
'use strict';
import template from './escalation.html!text';
import controller from './escalation.controller';

let escalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default escalationComponent;