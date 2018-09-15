// LINT_TAG F4B3B4E5EE3FB1424F70D05EAA65709845B8F05C29CBCAD14CA2846903CB392E
'use strict';
import template from './causeCodeQuery.html!text';
import controller from './causeCodeQuery.controller';

let causeCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeQueryComponent;
