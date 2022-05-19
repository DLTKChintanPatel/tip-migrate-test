// LINT_TAG FECAE73B8F2464F39AA65A908D02FBE57571724D7D6EE32FD9DFE16E41AE6426
'use strict';
import template from './recordLockQuery.html-modified.js';
import controller from './recordLockQuery.controller';

let recordLockQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default recordLockQueryComponent;
