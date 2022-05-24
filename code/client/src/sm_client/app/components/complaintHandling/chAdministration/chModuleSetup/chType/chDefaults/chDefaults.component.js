// LINT_TAG 23410F9153F4A03A708E326CDE8816B8A900E2F3EB89EC6AA8A29EAEFA47D530
'use strict';
import template from './chDefaults.html-modified.js';
import controller from './chDefaults.controller';

let chDefaultsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chDefaultsComponent;