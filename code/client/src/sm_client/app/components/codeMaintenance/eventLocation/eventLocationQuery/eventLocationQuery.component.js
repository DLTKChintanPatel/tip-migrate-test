// LINT_TAG 24A272471253B43221FFFBEE3A9CC7FE3C7BE3F55805B5F8AAF8B02D88C4A172
'use strict';
import template from './eventLocationQuery.html!text';
import controller from './eventLocationQuery.controller';

let eventLocationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default eventLocationQueryComponent;
