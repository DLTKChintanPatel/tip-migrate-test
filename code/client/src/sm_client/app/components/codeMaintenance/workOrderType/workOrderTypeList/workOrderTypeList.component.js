// LINT_TAG 50DC327D13B8F9C26BEA20256C7C9ED33CE869B9343A22CD9864A73B0DDA55BC
'use strict';
import template from './workorderTypeList.html!text';
import controller from './workorderTypeList.controller';

let workorderTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workorderTypeListComponent;
