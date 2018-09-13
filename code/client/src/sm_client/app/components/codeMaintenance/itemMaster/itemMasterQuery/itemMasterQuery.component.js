// LINT_TAG 96CB66BFBE53B938A5A12520B8B5F7F1026A17F0C636356F5B9A5525BB617355
'use strict';
import template from './itemMasterQuery.html!text';
import controller from './itemMasterQuery.controller';

let itemMasterQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterQueryComponent;
