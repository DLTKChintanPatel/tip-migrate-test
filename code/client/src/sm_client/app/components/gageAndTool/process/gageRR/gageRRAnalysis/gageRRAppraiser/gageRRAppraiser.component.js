// LINT_TAG 4B1E503331B6D7C6D146F43716354472E627D5D253E5C9017EAE06D53975B2EB
'use strict';
import template from './gageRRAppraiser.html-modified.js';
import controller from './gageRRAppraiser.controller';

let gageRRAppraiserComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gageRRAppraiserComponent;
