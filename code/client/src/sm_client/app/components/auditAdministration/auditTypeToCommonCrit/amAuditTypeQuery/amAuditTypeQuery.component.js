// LINT_TAG 40A5E39AC806A3236CFCDC646AA278B7B06652D3D7F990EB4AA0657322CA685A
'use strict';

import template from './amAuditTypeQuery.html-modified.js';
import controller from './amAuditTypeQuery.controller';

let amAuditTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amAuditTypeQueryComponent;
