// LINT_TAG 3506E71E7BD9806A79C27D36D5AC5B2113E4A7FD75B069F341790F4A12F3DF2D
'use strict';
import template from './keyWordQuery.html!text';
import controller from './keyWordQuery.controller';

let keyWordQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordQueryComponent;
