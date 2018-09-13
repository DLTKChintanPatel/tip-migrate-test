'use strict';
import template from './loginIdList.html!text';
import controller from './loginIdList.controller';

let loginIdListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdListComponent;
