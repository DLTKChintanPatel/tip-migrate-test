// LINT_TAG AE0E32A6285EA7267130BCE9EA32933AAB7BEEE400AD2AECD59B88BA409342D1
'use strict';
import template from './standardClosureQuery.html!text';
import controller from './standardClosureQuery.controller';

let standardClosureQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureQueryComponent;
