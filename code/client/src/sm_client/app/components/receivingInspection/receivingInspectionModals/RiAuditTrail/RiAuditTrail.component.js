// LINT_TAG 54C373CDE943E5BAF7F13165641734B5562FA0666114772C8D0A833C9C782D74
'use strict';
import template from './RiAuditTrail.html-modified.js';
import controller from './RiAuditTrail.controller';

let RiAuditTrailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
		},
		bindToController: true
	};
};

export default RiAuditTrailComponent;
