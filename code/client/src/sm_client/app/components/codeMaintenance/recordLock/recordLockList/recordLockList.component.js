// LINT_TAG A2C861F6EF2C2497D8C74AE8836AF96DA894C803BD3CFB3E72E314C646C6B4C7
'use strict';
import template from './recordLockList.html-modified.js';
import controller from './recordLockList.controller';

let recordLockListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default recordLockListComponent;
