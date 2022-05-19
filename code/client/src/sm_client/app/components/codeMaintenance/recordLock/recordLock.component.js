// LINT_TAG 9E99E7B6CD0B10A7C0AE4CA3EA700C8E184D4B5F1F62A9700D4D3A563D075AB1
'use strict';
import template from './recordLock.html-modified.js';
import controller from './recordLockState.controller';

let recordLockComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default recordLockComponent;