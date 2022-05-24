// LINT_TAG 96BA67C3828705D84A96C9575FA5B53E6F5904F842F0D5A066647ABF1C05659B
'use strict';
import template from './snParamsHistList.html-modified.js';
import controller from './snParamsHistList.controller';

let snParamsHistListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsHistListComponent;
