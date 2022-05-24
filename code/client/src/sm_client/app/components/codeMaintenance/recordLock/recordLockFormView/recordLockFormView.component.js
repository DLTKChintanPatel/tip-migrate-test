// LINT_TAG 6A537CA0FE7D0134484645843327F2C5E3000A2FC3E9181791DBE151257596E5
'use strict';
import template from './recordLockFormView.html-modified.js';
import controller from './recordLockFormView.controller';

let recordLockFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default recordLockFormViewComponent;
