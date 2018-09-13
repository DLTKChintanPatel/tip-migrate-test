'use strict';
import template from './correctiveActionCodeList.html!text';
import controller from './correctiveActionCodeList.controller';

let correctiveActionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeListComponent;
