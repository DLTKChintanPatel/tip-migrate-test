// LINT_TAG 7FA61868533E499A73185EDE3F9264179AC7119017450E229BDDC80166BF121D
'use strict';
import template from './workOrderTypeQuery.html-modified.js';
import controller from './workOrderTypeQuery.controller';

let workOrderTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeQueryComponent;
