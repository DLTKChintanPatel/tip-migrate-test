// LINT_TAG 4559F8D43F5A20999B8ECE26162B0101028D32A4497AEBC4D309B75D4258B71
'use strict';
import template from './workOrderTypeQuery.html!text';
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
