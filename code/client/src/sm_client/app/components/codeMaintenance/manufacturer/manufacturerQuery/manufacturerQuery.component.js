// LINT_TAG BBC40D64C0E4550F590B8E9D6BF897507A2EFFA857E1CDECA109739136D1C4B2
'use strict';
import template from './manufacturerQuery.html!text';
import controller from './manufacturerQuery.controller';

let manufacturerQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerQueryComponent;
