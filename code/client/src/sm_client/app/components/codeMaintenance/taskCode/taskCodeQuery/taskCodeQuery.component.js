// LINT_TAG FAADDF0A5A0E985DC09F6FB580ECBE8BBCD252E1DC593BF2B1B0BE4B62DBA14D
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
