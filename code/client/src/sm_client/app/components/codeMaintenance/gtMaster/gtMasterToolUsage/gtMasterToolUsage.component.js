// LINT_TAG 40BEA536D3916814496E836CFE115980BF711E5E5EB30231608E7D3C51800F42
'use strict';
import template from './gtMasterToolUsage.html-modified.js';
import controller from './gtMasterToolUsage.controller';

let gtMasterToolUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtMasterToolUsageComponent;
