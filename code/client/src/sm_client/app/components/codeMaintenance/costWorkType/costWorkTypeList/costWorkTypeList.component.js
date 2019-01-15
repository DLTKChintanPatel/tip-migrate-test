// LINT_TAG 6EC2B1C93CB9E151C2721974D58F4B61D079D897A44F3ED7265879D0EB29A742
'use strict';
import template from './costWorkTypeList.html!text';
import controller from './costWorkTypeList.controller';

let costWorkTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeListComponent;
