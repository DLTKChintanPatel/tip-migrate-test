// LINT_TAG A14C6DDD5B2748575577A9E97EEBADBF3714AB1BFB27931AA7B16FD5A34DD95F
'use strict';
import template from './criteriaStatus.html-modified.js';
import controller from './criteriaStatusState.controller';

let criteriaStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaStatusComponent;