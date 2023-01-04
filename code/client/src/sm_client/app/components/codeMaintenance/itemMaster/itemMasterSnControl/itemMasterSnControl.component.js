// LINT_TAG C8D028AB1C58E65425D52209AD7BA5BA65D4D6C01EE3EE31A3EB3EEBA32ED599
'use strict';
import template from './itemMasterSnControl.html-modified.js';
import controller from './itemMasterSnControl.controller';

let itemMasterSnControlComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterSnControlComponent;
