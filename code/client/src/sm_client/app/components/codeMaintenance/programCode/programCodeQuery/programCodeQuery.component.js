// LINT_TAG 4780115553218E6D3D01E236C93FD286C81925691DB09540657D07780E72E492
'use strict';
import template from './programCodeQuery.html!text';
import controller from './programCodeQuery.controller';

let programCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeQueryComponent;
