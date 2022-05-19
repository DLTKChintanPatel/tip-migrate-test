// LINT_TAG 72ED118F755DE509AEDF49F2CE760D59031E1AEC6B624785A6FE42759FEB4D01
'use strict';
import template from './industrialSecurityClassificationList.html-modified.js';
import controller from './industrialSecurityClassificationList.controller';

let industrialSecurityClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default industrialSecurityClassificationListComponent;
