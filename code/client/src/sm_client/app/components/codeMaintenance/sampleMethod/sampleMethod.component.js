// LINT_TAG EDE620D1F52DE19EBB70B4D5E6249312C5153EC98DD1103A8CEB9663E49595DC
'use strict';
import template from './sampleMethod.html!text';
import controller from './sampleMethodState.controller';

let sampleMethodComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodComponent;