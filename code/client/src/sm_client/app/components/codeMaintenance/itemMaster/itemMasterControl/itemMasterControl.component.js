// LINT_TAG A554940C6038043FC523EFF40E677439FD5F156CB26440F32DE7C08D114616A0
'use strict';
import template from './itemMasterControl.html-modified.js';
import controller from './itemMasterControl.controller';

let itemMasterControlComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterControlComponent;
