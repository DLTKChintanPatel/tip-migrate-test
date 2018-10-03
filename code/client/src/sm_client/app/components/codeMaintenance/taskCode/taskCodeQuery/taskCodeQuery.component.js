// LINT_TAG BA612E24CF3C33814360F85C1C4E9655628688BC8479C1F7AC15FD6E8329B4B8
'use strict';
import template from './taskCodeQuery.html!text';
import controller from './taskCodeQuery.controller';

let taskCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeQueryComponent;
